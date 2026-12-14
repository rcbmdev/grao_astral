// Estado da interação, compartilhado entre os eventos do DOM (no quadro da cena) e o useFrame.
// Fica num objeto mutável (useRef), não em estado do React: muda a cada movimento e não deve re-renderizar.

export type Controle = {
  /** giro do pacote em y (rad) e velocidade atual (rad/s) */
  angulo: number
  velocidade: number
  arrastando: boolean
  ultimoX: number
  ultimoT: number
  /** ponteiro sobre a cena, em coordenadas normalizadas (-1 a 1), para afastar os grãos */
  ponteiro: { x: number; y: number; ativo: boolean }
  /** inclinação desejada (-1 a 1), vinda do mouse (desktop) ou do giroscópio (celular) */
  inclinacao: { x: number; y: number }
  /** pede um quadro novo quando a cena está parada (frameloop "demand") */
  invalidar: () => void
}

export function novoControle(angulo: number): Controle {
  return {
    angulo, velocidade: 0, arrastando: false, ultimoX: 0, ultimoT: 0,
    ponteiro: { x: 0, y: 0, ativo: false },
    inclinacao: { x: 0, y: 0 },
    invalidar: () => {},
  }
}
