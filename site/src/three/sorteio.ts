/** Gerador pseudoaleatório com semente (mulberry32): a cena sai igual a cada carregamento. */
export function sorteio(semente: number) {
  let a = semente >>> 0
  const proximo = () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  /** número entre min e max */
  const entre = (min: number, max: number) => min + (max - min) * proximo()
  return { proximo, entre }
}
