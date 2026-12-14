// Gera public/hero/ato-1.webp … ato-4.webp: o estado final de cada ato do hero, fotografado da cena 3D.
// Usadas no celular (só o ato 3) e com movimento reduzido no desktop (as quatro).
//
//   npm run imagens:atos
//
// Sobe um servidor de desenvolvimento próprio (porta 5179), abre o site no Chromium do Playwright
// (instalado na raiz do repositório: rode `npm install` lá antes), rola até cada ato pelo
// window.__roteiro (só existe em desenvolvimento), fotografa a cena e converte para WebP no próprio navegador.
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const site = join(dirname(fileURLToPath(import.meta.url)), '..')
const { chromium } = createRequire(join(site, '..', 'package.json'))('playwright')
const PORTA = 5179
const URL_SITE = `http://localhost:${PORTA}/`
const saida = join(site, 'public', 'hero')
mkdirSync(saida, { recursive: true })

// --bypass-lock: funciona mesmo com o `npm run dev` aberto (o Vite recusa dois servidores no mesmo projeto)
const servidor = spawn(join(site, 'node_modules', '.bin', 'vite'), ['--port', String(PORTA), '--strictPort', '--bypass-lock'], { cwd: site, stdio: ['ignore', 'ignore', 'inherit'] })
const parar = () => servidor.kill()
process.on('exit', parar)

async function esperarServidor() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(URL_SITE)).ok) return } catch { /* ainda subindo */ }
    await new Promise(r => setTimeout(r, 500))
  }
  throw new Error('o servidor de desenvolvimento não respondeu')
}

try {
  await esperarServidor()
  const navegador = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
  // 706 px de altura deixam o canvas perto de 4:5, a proporção em que as imagens são mostradas
  const pagina = await navegador.newPage({ viewport: { width: 1440, height: 706 }, deviceScaleFactor: 2, reducedMotion: 'no-preference' })
  const erros = []
  pagina.on('pageerror', e => erros.push(e.message))
  await pagina.goto(URL_SITE)
  await pagina.waitForFunction(() => window.__roteiro, null, { timeout: 30000 })
  await pagina.waitForTimeout(4000)                     // fontes, estampa e a queda dos grãos do ato 1
  await pagina.mouse.move(0, 0)                         // pacote sem inclinação pelo mouse

  for (const n of [1, 2, 3, 4]) {
    await pagina.evaluate(ato => window.__roteiro.irPara(ato), `ato${n}`)
    await pagina.waitForTimeout(2500)                   // scrub alcança a posição e a câmera para
    const png = await pagina.locator('[data-cena]').screenshot()
    const webp = await pagina.evaluate(async b64 => {
      const img = new Image()
      img.src = 'data:image/png;base64,' + b64
      await img.decode()
      const c = document.createElement('canvas')
      c.width = img.naturalWidth
      c.height = img.naturalHeight
      c.getContext('2d').drawImage(img, 0, 0)
      return { url: c.toDataURL('image/webp', 0.82), w: c.width, h: c.height }
    }, png.toString('base64'))
    const arquivo = join(saida, `ato-${n}.webp`)
    writeFileSync(arquivo, Buffer.from(webp.url.split(',')[1], 'base64'))
    console.log(`ato ${n}: ${webp.w}×${webp.h} → public/hero/ato-${n}.webp`)
  }
  await navegador.close()
  if (erros.length) { console.error('erros na página:\n' + erros.join('\n')); process.exitCode = 1 }
} finally {
  parar()
}
