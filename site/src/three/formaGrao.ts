import { BufferAttribute, SphereGeometry } from 'three'
import { sorteio } from './sorteio'

// Grão de café só com primitiva: uma esfera alongada, com um lado achatado e o sulco em S no meio dele.

export const GRAO = { comprimento: 0.17, largura: 0.12, espessura: 0.085 }

export function geometriaDoGrao() {
  const g = new SphereGeometry(1, 28, 20)
  const pos = g.attributes.position
  const tinta = new Float32Array(pos.count * 3)          // cor por vértice: o sulco fica mais escuro
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i)
    let z = pos.getZ(i)
    let escuro = 0
    if (z > 0) {
      z *= 0.5                                            // a face de cima do grão é quase plana
      const centro = 0.16 * Math.sin(y * 2.4)              // o sulco faz um S ao longo do comprimento
      const fundo = Math.exp(-((x - centro) ** 2) / 0.02) * (1 - y * y)
      z -= 0.42 * fundo
      escuro = fundo
    }
    tinta.fill(1 - 0.7 * escuro, i * 3, i * 3 + 3)
    pos.setXYZ(i, x * (GRAO.largura / 2), y * (GRAO.comprimento / 2), z * (GRAO.espessura / 2))
  }
  g.setAttribute('color', new BufferAttribute(tinta, 3))
  g.computeVertexNormals()
  return g
}

/** Órbita de cada grão em volta do pacote. Elipse mais funda que larga: grãos passam na frente e atrás sem sair do quadro. */
export type Orbita = {
  raioX: number; raioZ: number; angulo: number; velocidade: number
  altura: number; balanco: number; fase: number
  giro: [number, number, number]; eixo: [number, number, number]; escala: number; tom: number
}

export function sortearOrbitas(quantos: number): Orbita[] {
  const r = sorteio(2023)
  return Array.from({ length: quantos }, (_, i) => {
    const anel = r.proximo()
    return {
      raioX: 1.05 + anel * 0.55,
      raioZ: 1.2 + anel * 1.1,
      angulo: (i / quantos) * Math.PI * 2 + r.entre(-0.3, 0.3),
      velocidade: r.entre(0.05, 0.12) * (r.proximo() < 0.85 ? 1 : -1),
      altura: r.entre(0.25, 2.55),
      balanco: r.entre(0.03, 0.09),
      fase: r.entre(0, Math.PI * 2),
      giro: [r.entre(0, 6.28), r.entre(0, 6.28), r.entre(0, 6.28)],
      eixo: [r.entre(-0.5, 0.5), r.entre(-0.6, 0.6), r.entre(-0.4, 0.4)],
      escala: r.entre(0.8, 1.2),
      tom: r.proximo(),
    }
  })
}
