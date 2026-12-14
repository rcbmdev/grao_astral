import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three'
import { sorteio } from './sorteio'
import type { Token } from './tokens'

// Papel kraft gerado no código, na cor café dos tokens: fibras curtas e pintas, em dois canvas.
// - cor: base --fg com fibras um pouco mais claras e mais escuras;
// - relevo (bumpMap): as mesmas fibras em claro sobre escuro, para a luz rasante "pegar" no papel.

const LADO = 1024

function fibras(ctx: CanvasRenderingContext2D, semente: number, cores: string[], alfa: [number, number]) {
  const r = sorteio(semente)
  ctx.lineCap = 'round'
  for (let i = 0; i < 5200; i++) {
    const x = r.entre(0, LADO), y = r.entre(0, LADO)
    const ang = r.entre(-0.5, 0.5) + (r.proximo() < 0.5 ? 0 : Math.PI / 2) * 0.25   // fibras quase alinhadas, como no papel
    const comp = r.entre(6, 26)
    ctx.strokeStyle = cores[Math.floor(r.proximo() * cores.length)]
    ctx.globalAlpha = r.entre(alfa[0], alfa[1])
    ctx.lineWidth = r.entre(0.6, 1.8)
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + Math.cos(ang) * comp, y + Math.sin(ang) * comp)
    ctx.stroke()
  }
  for (let i = 0; i < 9000; i++) {                   // pintas miúdas
    ctx.fillStyle = cores[Math.floor(r.proximo() * cores.length)]
    ctx.globalAlpha = r.entre(alfa[0], alfa[1]) * 0.8
    ctx.fillRect(r.entre(0, LADO), r.entre(0, LADO), r.entre(1, 2.4), r.entre(1, 2.4))
  }
  ctx.globalAlpha = 1
}

function canvas(base: string) {
  const c = document.createElement('canvas')
  c.width = c.height = LADO
  const ctx = c.getContext('2d')!
  ctx.fillStyle = base
  ctx.fillRect(0, 0, LADO, LADO)
  return { c, ctx }
}

export function criarKraft(cores: Record<Token, string>) {
  const cor = canvas(cores.fg)
  fibras(cor.ctx, 7, [cores['fg-muted'], cores['fg-dim'], cores.accent], [0.05, 0.16])
  fibras(cor.ctx, 11, [cores.fg], [0.2, 0.4])

  const relevo = canvas(cores.fg)
  fibras(relevo.ctx, 7, [cores.surface, cores.line], [0.25, 0.6])

  const mapa = new CanvasTexture(cor.c)
  mapa.colorSpace = SRGBColorSpace
  const bump = new CanvasTexture(relevo.c)
  for (const t of [mapa, bump]) {
    t.wrapS = t.wrapT = RepeatWrapping
    t.repeat.set(2, 2)
    t.anisotropy = 8
  }
  return { mapa, bump }
}
