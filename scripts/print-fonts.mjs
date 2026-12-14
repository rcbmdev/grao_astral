// print-fonts.mjs — gera as fontes estáticas do PDF (deck/vendor/fonts/print + deck/css/print-fonts.css).
//
// Por quê: o Chromium grava fonte VARIÁVEL no PDF como Type3, e aí o texto sai picotado
// ("Prod ut or"): a busca e o copiar/colar falham. Fonte estática sai como fonte normal.
// Como: abre cada deck (index.html da raiz e deck/*.html) em ?print, lê Deck.printFonts (fonte, peso e tamanho óptico de cada texto,
// calculados por deck.js) e corta cada combinação a partir da MESMA fonte variável de tokens.css,
// com fontTools (varLib.instancer). Assim o PDF fica igual à tela, e não com o corte "de texto" genérico.
// Só gera o que falta (cache por nome de arquivo). Chamado pelo export; pode rodar sozinho:
//   node scripts/print-fonts.mjs
// Precisa de Python com fonttools + brotli. Com o uv instalado, ele baixa os dois sozinho.
import { chromium } from 'playwright';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const deckDir = join(root, 'deck');
const outDir = join(deckDir, 'vendor', 'fonts', 'print');
const cssOut = join(deckDir, 'css', 'print-fonts.css');
// todos os decks: o principal na raiz (index.html) e os de deck/*.html; o print-fonts.css é compartilhado
const decks = [join(root, 'index.html')].concat(readdirSync(deckDir).filter(f => f.endsWith('.html')).map(f => join(deckDir, f)));

// fonte variável de cada família, lida dos @font-face de tokens.css (troca de marca não exige mexer aqui)
const tokens = readFileSync(join(deckDir, 'css', 'tokens.css'), 'utf8');
const sources = {};
for (const m of tokens.matchAll(/@font-face\s*\{([^}]*)\}/g)) {
  const fam = /font-family:\s*["']?([^"';]+)["']?/.exec(m[1]);
  const src = /url\(["']?([^"')]+)["']?\)/.exec(m[1]);
  if (fam && src) sources[fam[1].trim()] = resolve(join(deckDir, 'css'), src[1]);
}

const browser = await chromium.launch();
const seen = new Map();
for (const d of decks) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto(pathToFileURL(d).href + '?print');
  await page.waitForFunction(() => window.Deck && window.Deck.ready);
  for (const c of await page.evaluate(() => window.Deck.printFonts || [])) seen.set(c.family + '|' + c.weight, c);
  await page.close();
}
await browser.close();
const combos = [...seen.values()].sort((a, b) => (a.family + a.weight).localeCompare(b.family + b.weight));

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
mkdirSync(outDir, { recursive: true });
const jobs = [];
for (const c of combos) {
  c.file = `${slug(c.family)}-${c.weight}.woff2`;
  const src = sources[c.source];
  if (!src || !existsSync(src)) { console.error(`✗ fonte variável de "${c.source}" não encontrada em tokens.css`); process.exit(1); }
  if (!existsSync(join(outDir, c.file))) jobs.push({ src, out: join(outDir, c.file), axes: { wght: c.weight, ...(c.opsz ? { opsz: c.opsz } : {}) } });
}

if (jobs.length) {
  // eixos não listados ficam no valor padrão: a instância precisa sair 100% estática
  const py = `
import json, sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
for j in json.loads(sys.argv[1]):
    f = TTFont(j["src"])
    axes = {a.axisTag: a.defaultValue for a in f["fvar"].axes}
    for k, v in j["axes"].items():
        a = next(a for a in f["fvar"].axes if a.axisTag == k)
        axes[k] = min(a.maxValue, max(a.minValue, v))
    s = instancer.instantiateVariableFont(f, axes)
    s.flavor = "woff2"
    s.save(j["out"])
    print("  ✓", j["out"].split("/")[-1])
`;
  const hasUv = spawnSync('uv', ['--version']).status === 0;
  const [cmd, args] = hasUv
    ? ['uv', ['run', '--quiet', '--no-project', '--with', 'fonttools', '--with', 'brotli', 'python', '-c', py, JSON.stringify(jobs)]]
    : ['python3', ['-c', py, JSON.stringify(jobs)]];
  console.log(`Gerando ${jobs.length} fonte(s) estática(s) para o PDF…`);
  try { execFileSync(cmd, args, { stdio: 'inherit' }); }
  catch { console.error('✗ falhou. Instale o uv (https://docs.astral.sh/uv) ou: pip install fonttools brotli'); process.exit(1); }
}

const css = ['/* GERADO por scripts/print-fonts.mjs. Não edite: rode o script (o export já roda).',
  '   Fontes estáticas usadas só no PDF (modo ?print); na tela o deck usa as variáveis de tokens.css. */']
  .concat(combos.map(c => `@font-face { font-family: "${c.family}"; src: url("../vendor/fonts/print/${c.file}") format("woff2"); font-weight: ${c.weight}; font-display: block; }`))
  .join('\n') + '\n';
writeFileSync(cssOut, css);
console.log(`✓ ${combos.length} fontes estáticas para o PDF (${jobs.length} novas) · css/print-fonts.css`);
