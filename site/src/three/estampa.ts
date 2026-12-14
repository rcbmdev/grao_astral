import { CanvasTexture, SRGBColorSpace } from 'three'
import { fonteDoToken, lerTokens } from './tokens'

// Estampa da frente do pacote: o logo.svg e o nome da marca, desenhados num canvas transparente
// e aplicados no corpo como decal. O logo do brief é café (#3B2416), a mesma cor do pacote:
// por isso ele é redesenhado em creme (token --surface), como uma impressão clara sobre o café.

export const ESTAMPA = { largura: 1024, altura: 1280 }   // proporção 0,8: o decal usa a mesma

function imagem(src: string): Promise<HTMLImageElement | null> {
  return new Promise(resolve => {
    const img = new Image()
    img.onload = () => resolve(img.naturalWidth > 0 ? img : null)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

/** O logo como está, e uma versão com os traços preenchidos (fill = cor do traço): a silhueta que leva verniz. */
async function carregarLogo() {
  const resp = await fetch(`${import.meta.env.BASE_URL}logo.svg`).catch(() => null)
  const svg = resp?.ok ? await resp.text() : ''
  if (!svg.includes('<svg')) return { logo: null, silhueta: null }
  const url = (texto: string) => URL.createObjectURL(new Blob([texto], { type: 'image/svg+xml' }))
  // sem fill="none" o SVG volta ao preenchimento padrão: o traço fechado do grão vira uma forma cheia
  const preenchido = svg.replace(/\sfill="none"/g, '')
  const [logo, silhueta] = await Promise.all([imagem(url(svg)), imagem(url(preenchido))])
  return { logo, silhueta }
}

/** Desenha a imagem numa camada à parte e troca todas as cores dela por `cor` (mantém só o desenho). */
function recolorir(img: HTMLImageElement, w: number, h: number, cor: string) {
  const camada = document.createElement('canvas')
  camada.width = w
  camada.height = h
  const ctx = camada.getContext('2d')!
  ctx.drawImage(img, 0, 0, w, h)
  ctx.globalCompositeOperation = 'source-in'
  ctx.fillStyle = cor
  ctx.fillRect(0, 0, w, h)
  return camada
}

export async function criarEstampa() {
  const c = lerTokens()
  const display = fonteDoToken('font-display')
  const sans = fonteDoToken('font-sans')
  await Promise.all([document.fonts.load(`600 150px ${display}`), document.fonts.load(`600 40px ${sans}`)])
  const { logo, silhueta } = await carregarLogo()

  const { largura: L, altura: A } = ESTAMPA
  const canvas = document.createElement('canvas')
  canvas.width = L
  canvas.height = A
  const ctx = canvas.getContext('2d')!
  ctx.textAlign = 'center'

  // logo, em creme; e, num canvas à parte, a silhueta dele em café para o verniz
  const caixa = 430
  const verniz = document.createElement('canvas')
  verniz.width = L
  verniz.height = A
  if (logo) {
    const s = Math.min(caixa / logo.naturalWidth, caixa / logo.naturalHeight)
    const w = Math.round(logo.naturalWidth * s), h = Math.round(logo.naturalHeight * s)
    const x = (L - w) / 2, y = 60 + (caixa - h) / 2
    ctx.drawImage(recolorir(logo, w, h, c.surface), x, y)
    if (silhueta) verniz.getContext('2d')!.drawImage(recolorir(silhueta, w, h, c.fg), x, y)
  }

  // nome da marca
  ctx.fillStyle = c.surface
  ctx.font = `600 150px ${display}`
  ctx.fillText('Grão', L / 2, 690)
  ctx.fillText('Austral', L / 2, 845)

  // filete terracota e linha de baixo
  ctx.fillStyle = c['accent-fill']
  ctx.fillRect(L / 2 - 80, 915, 160, 8)
  ctx.fillStyle = c.surface
  ctx.font = `600 50px ${sans}`
  ctx.letterSpacing = '10px'
  ctx.fillText('CAFÉS ESPECIAIS', L / 2, 1030)
  ctx.globalAlpha = 0.75
  ctx.font = `500 44px ${sans}`
  ctx.letterSpacing = '4px'
  ctx.fillText('250 g', L / 2, 1160)

  const textura = (fonte: HTMLCanvasElement) => {
    const tex = new CanvasTexture(fonte)
    tex.colorSpace = SRGBColorSpace
    tex.flipY = false            // o decal projeta com o v invertido em relação ao canvas
    tex.anisotropy = 8
    return tex
  }
  return { tinta: textura(canvas), verniz: textura(verniz) }
}
