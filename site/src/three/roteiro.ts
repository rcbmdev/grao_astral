// Estado da cena 3D comandado pela rolagem do hero (os 4 atos de roteiro_scroll.md).
// É um objeto comum, mutável: a timeline do GSAP (com ScrollTrigger e scrub) anima os números,
// e o useFrame da cena lê esses números a cada quadro. Nada aqui passa pelo estado do React.

export type Pose = { px: number; py: number; pz: number; tx: number; ty: number; tz: number }

export type Roteiro = {
  /** câmera: posição (p) e ponto para onde olha (t) */
  cam: Pose
  /** giro do pacote principal em y (rad) */
  giro: number
  /** luz principal: 0 = creme, 1 = terracota */
  calor: number
  /** queda dos grãos no ato 1: 0 = todos lá em cima, 1 = em órbita em volta do pacote */
  queda: number
  /** cópias do pacote que formam a pilha no ato 4: 0 = dentro do pacote principal, 1 = no lugar */
  pilha: { p: number }[]
}

export type Ato = 'ato1' | 'ato2' | 'ato3' | 'ato4'

/** Onde a câmera fica em cada ato. */
export const POSES: Record<Ato, Pose> = {
  ato1: { px: 0, py: 10.5, pz: 3.2, tx: 0, ty: 0.6, tz: 0 },          // de cima: os grãos caem sobre o pacote
  ato2: { px: 0.2, py: 2.4, pz: 8.6, tx: 0.2, ty: 1.2, tz: 0 },       // três quartos: o pacote gira na luz quente
  ato3: { px: 0, py: 1.4, pz: 6.5, tx: 0, ty: 1.15, tz: 0 },          // perto: o rótulo com o logo
  ato4: { px: 2.8, py: 7.2, pz: 12, tx: 1.0, ty: 0.7, tz: -0.5 },     // aberto e de cima: o pacote e a pilha
}

/** Campo de visão vertical da câmera no roteiro: o canvas fica em pé, então precisa de mais ângulo que o quadrado. */
export const FOV_ROTEIRO = 38

/** Giro do pacote e calor da luz em cada ato. */
export const GIROS: Record<Ato, number> = { ato1: -Math.PI - 0.4, ato2: -0.4, ato3: 0, ato4: 0.3 }
export const CALOR: Record<Ato, number> = { ato1: 0, ato2: 1, ato3: 0.35, ato4: 0.35 }

export const COPIAS = 4

export function novoRoteiro(): Roteiro {
  return {
    cam: { ...POSES.ato1 },
    giro: GIROS.ato1,
    calor: CALOR.ato1,
    queda: 0,
    pilha: Array.from({ length: COPIAS }, () => ({ p: 0 })),
  }
}

/** Estado final de um ato, já pronto (para as imagens estáticas e para quem chega no meio da página). */
export function irParaAto(r: Roteiro, ato: Ato) {
  Object.assign(r.cam, POSES[ato])
  r.giro = GIROS[ato]
  r.calor = CALOR[ato]
  r.queda = 1
  r.pilha.forEach(c => { c.p = ato === 'ato4' ? 1 : 0 })
}
