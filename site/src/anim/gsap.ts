import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Um lugar só para registrar os plugins: todo o site importa o gsap daqui.
gsap.registerPlugin(ScrollTrigger)

/** Media query das animações: só anima quem não pediu movimento reduzido (regra 12 do CLAUDE.md). */
export const COM_MOVIMENTO = '(prefers-reduced-motion: no-preference)'

export { gsap, ScrollTrigger }
