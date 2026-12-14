// check-tokens.mjs — reprova cor ou fonte fora dos tokens de ../deck/css/tokens.css.
// 1. Código (src/): nenhuma cor literal (#hex, rgb(), hsl(), oklch()...), nenhum valor arbitrário de
//    cor/fonte no Tailwind (bg-[...], text-[#...], font-[...]) e nenhum font-family/color em style={{}}.
// 2. Build (dist/, se existir): toda cor literal do CSS final tem de existir no tokens.css, e todo
//    font-family tem de apontar para um token (var(--font-...)).
// Uso: npm run check:tokens   (o npm run build já roda antes, pelo script "check")
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const site = join(dirname(fileURLToPath(import.meta.url)), '..')
const tokensFile = join(site, '..', 'deck', 'css', 'tokens.css')
const problems = []

const walk = (dir, exts) => readdirSync(dir).flatMap(f => {
  const p = join(dir, f)
  return statSync(p).isDirectory() ? walk(p, exts) : exts.some(e => p.endsWith(e)) ? [p] : []
})
// sem a flag i: as funções de cor do CSS são minúsculas, e assim `new Color(...)` do three.js (que só lê tokens) passa
const COLOR_FN = /\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/g
const HEX = /#[0-9a-f]{3,8}\b/gi
// cor → [r, g, b, a]: o minificador troca rgba(59,36,22,.12) por #3b24161f, então compara pelo valor
function rgba(c) {
  c = c.toLowerCase().replace(/\s+/g, '')
  let m
  if ((m = /^#([0-9a-f]{3,8})$/.exec(c))) {
    let h = m[1]
    if (h.length <= 4) h = [...h].map(x => x + x).join('')
    const n = [0, 2, 4, 6].map(i => (h.length > i ? parseInt(h.slice(i, i + 2), 16) : 255))
    return [n[0], n[1], n[2], Math.round((n[3] / 255) * 100) / 100]
  }
  if ((m = /^rgba?\(([\d.]+),([\d.]+),([\d.]+)(?:,([\d.]+))?\)$/.exec(c)))
    return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : Math.round(+m[4] * 100) / 100]
  return null
}
const key = c => { const v = rgba(c); return v ? v.join(',') : c.toLowerCase().replace(/\s+/g, '') }

// ---------- 1. código-fonte ----------
for (const file of walk(join(site, 'src'), ['.ts', '.tsx', '.css'])) {
  const rel = relative(site, file)
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    const code = line.replace(/\/\/.*$|\/\*.*?\*\//g, '')              // ignora comentários de linha
    const where = `${rel}:${i + 1}`
    for (const m of code.match(HEX) || []) problems.push(`${where} cor literal ${m}`)
    for (const m of code.match(COLOR_FN) || []) problems.push(`${where} cor literal ${m}...)`)
    for (const m of code.match(/\b(bg|text|border|fill|stroke|from|via|to|ring|outline|shadow|decoration|accent|caret|divide|placeholder)-\[[^\]]*\]/g) || [])
      if (!/^[a-z]+-\[(length|size|position|number|percentage|\d)/.test(m) && !/-\[\d/.test(m)) problems.push(`${where} valor arbitrário ${m}`)
    for (const m of code.match(/\bfont-\[[^\]]*\]/g) || []) problems.push(`${where} fonte arbitrária ${m}`)
    if (/style=\{\{[^}]*\b(color|background|backgroundColor|fontFamily|borderColor)\s*:/.test(code)) problems.push(`${where} cor ou fonte em style={{}}`)
    if (rel.endsWith('.css') && /font-family\s*:(?!\s*var\(--font-)/.test(code)) problems.push(`${where} font-family fora dos tokens`)
  })
}

// ---------- 2. CSS final do build ----------
const dist = join(site, 'dist')
if (existsSync(dist)) {
  const tokens = readFileSync(tokensFile, 'utf8')
  const allowed = new Set([...(tokens.match(HEX) || []), ...(tokens.match(/rgba?\([^)]*\)/gi) || [])].map(key))
  allowed.add(key('#0000'))   // transparent (o minificador escreve #0000)
  for (const file of walk(dist, ['.css'])) {
    // fora da conta: valores iniciais internos do Tailwind (--tw-*: 0 0 #0000, ring-offset #fff), que só
    // pintam se um utilitário como ring-offset for usado, e o teste de suporte do navegador em @supports
    const css = readFileSync(file, 'utf8')
      .replace(/--tw-[\w-]+:[^;}]*/g, '').replace(/initial-value:[^;}]*/g, '').replace(/rgb\(from red r g b\)/g, '')
    for (const m of css.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)|oklch\([^)]*\)|oklab\([^)]*\)/gi) || []) {
      if (!allowed.has(key(m))) problems.push(`dist: cor fora dos tokens no CSS final: ${m}`)
    }
    for (const m of css.match(/font-family:[^;}]+/g) || []) {
      const v = m.slice(12).trim()
      if (!/^var\(--(font-|default-)/.test(v) && !/^inherit$/.test(v) && !tokens.includes(v.split(',')[0].trim()))
        problems.push(`dist: font-family fora dos tokens: ${m}`)
    }
  }
}

if (problems.length) {
  console.error(`✗ ${problems.length} problema(s) de tokens:\n  ` + problems.join('\n  '))
  process.exit(1)
}
console.log('✓ nenhuma cor ou fonte fora dos tokens' + (existsSync(dist) ? ' (código e CSS do build)' : ' (código)'))
