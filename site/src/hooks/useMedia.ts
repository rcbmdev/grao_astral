import { useEffect, useState } from 'react'

/** true enquanto a media query casa; acompanha mudanças (girar o tablet, ligar o movimento reduzido). */
export function useMedia(consulta: string) {
  const [sim, setSim] = useState(() => matchMedia(consulta).matches)
  useEffect(() => {
    const mq = matchMedia(consulta)
    const mudar = () => setSim(mq.matches)
    mudar()
    mq.addEventListener('change', mudar)
    return () => mq.removeEventListener('change', mudar)
  }, [consulta])
  return sim
}
