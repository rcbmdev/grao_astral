import { BoxGeometry } from 'three'

// Forma do pacote stand-up, em unidades da cena (≈ 1 unidade = 10 cm).
export const PACOTE = { largura: 1.5, altura: 2.3, fundo: 0.74 }

/**
 * Meia-espessura no centro, na altura t (0 = fundo, 1 = topo). Perfil de pacote cheio de café:
 * largo no fole de baixo, abaulado no meio e fechando rápido até a solda fina do topo.
 */
export function meiaEspessura(t: number) {
  const cheio = Math.sqrt(Math.max(0, 1 - Math.pow(Math.min(1, Math.max(0, t)), 2.8)))
  return (PACOTE.fundo / 2) * (0.14 + 0.86 * cheio)
}

/** Abaulamento ao longo da largura (xn de -1 a 1): costuras laterais finas, centro cheio. */
export function abaulado(xn: number) {
  return 0.16 + 0.84 * Math.pow(Math.max(0, Math.cos((xn * Math.PI) / 2)), 0.6)
}

/** Altura y (centro do pacote em 0) → t de 0 a 1. */
export const tDeY = (y: number) => (y + PACOTE.altura / 2) / PACOTE.altura

/** z da superfície da frente no centro da largura, e a inclinação dela (para encostar peças na curva). */
export function frente(y: number) {
  const z = meiaEspessura(tDeY(y))
  const e = 0.01
  const dz = (meiaEspessura(tDeY(y + e)) - meiaEspessura(tDeY(y - e))) / (2 * e)
  return { z, inclinacao: -Math.atan(dz) }   // rotação em x que alinha uma peça plana com a superfície
}

/**
 * Corpo: uma caixa subdividida, deformada vértice a vértice.
 * Embaixo fica cheio e oval (o fole que faz o pacote ficar em pé), no topo fica fino como a solda,
 * e as laterais ficam finas como costuras. A frente e o verso ficam levemente abaulados.
 */
export function geometriaDoCorpo() {
  const { largura, altura, fundo } = PACOTE
  const g = new BoxGeometry(largura, altura, fundo, 36, 48, 10)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i)
    const t = tDeY(y)
    const xn = x / (largura / 2)
    const u = z / (fundo / 2)                                  // -1 (verso) a 1 (frente)
    pos.setZ(i, u * meiaEspessura(t) * abaulado(xn))
    pos.setX(i, x * (1 + 0.025 * (1 - t)))                     // um pouco mais largo no fole
  }
  g.computeVertexNormals()
  return g
}
