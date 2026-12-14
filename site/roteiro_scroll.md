Crie a animação de scroll do hero em 4 atos, conforme esta tabela:

| Ato | O que o 3D faz | Texto na tela | Regra de animação |
|---|---|---|---|
| 1. Origem | Grãos caem sobre o pacote fechado, câmera de cima | Do pé de café na Mantiqueira | Entrada com power3.out, de 0,4 a 0,8 s |
| 2. Torra | Pacote gira 180° e a luz esquenta para terracota | Torrado na semana em que você recebe | Deslocamento com power2.inOut |
| 3. Produto | Câmera se aproxima e mostra o rótulo com o logo | Escolha seu plano | O texto final já está escrito no HTML |
| 4. Para empresas | O pacote se multiplica em uma pilha | Café especial no seu escritório | No máximo um elemento elástico |

Use ScrollTrigger com scrub e pin. Siga as regras de animação do
CLAUDE.md. O texto de cada ato fica escrito no HTML; a animação só
revela. Porte as receitas reveal e countUp do deck para um módulo
TypeScript e use nas seções de planos e números. Com
prefers-reduced-motion, mostre o estado final de cada ato. Abaixo de
768px, troque a cena 3D por uma imagem: gere essa imagem com um
screenshot do ato 3.