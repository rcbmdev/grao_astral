# Grão Austral: café especial rastreável no escritório. Reunião com investidores-anjo (presencial), 12 min
Mensagem central: o café especial rastreável, torrado na semana, chegando aos escritórios.
Pedido: R$ 1,5 milhão para abrir a operação B2B (meta: 300 empresas em 18 meses).
Público: investidores-anjo · Nível: não técnico em café, atento a tração, mercado e uso do dinheiro
Formato: projetado na sala e enviado depois por link, então precisa funcionar no celular (brief §9).
Identidade: tema do brief §8 (café #3B2416, creme #F3E9DC, terracota #C8643B, verde mata #2F4A3A; Fraunces + Inter).

> Todos os números da empresa vêm do `brief.md`, que os declara **fictícios, para fins didáticos**.
> Legenda das marcações:
> - **[DADO A PESQUISAR]**: dado externo (mercado, preços de terceiros) sem fonte no brief. Não entra no slide sem fonte.
> - **[A CONFIRMAR COM A EMPRESA]**: dado interno que o brief não traz (nomes, preços B2B, valuation).

| # | id | título (frase com verbo) | ideia única | cena / receitas | tempo | fonte ou ressalva |
|---|----|--------------------------|-------------|-----------------|-------|-------------------|
| 1 | capa | Torrado na segunda, na sua mesa na sexta. | Somos café especial rastreável e viemos captar para o B2B | `splitChars` + `reveal` | 0:30 | Frase do brief §7 (a versão “na mesa do escritório” não cabia em 2 linhas no tamanho de capa). Nome de quem apresenta: [A CONFIRMAR COM A EMPRESA] |
| 2 | problema | Hoje o escritório escolhe entre barato, prático ou bom | Cada opção entrega só uma coisa; a Grão Austral junta frescor, origem e plano para escritório | `reveal` (3 cards, `stagger` 0.15) + `reveal` do card Grão Austral + `pulse` | 1:30 | Categorias do brief §6, sem marcas reais. Cards com “resolve / falta” no lugar da matriz: o brief não diz, por ex., se clubes são rastreáveis. Custo por xícara da cápsula e volume de resíduo: [DADO A PESQUISAR] |
| 3 | solucao | Do produtor ao escritório com até 7 dias de torra | O caminho produtor → torra → escritório é curto e visível | `flow` + `drawPath` (4 nós, pacote percorrendo, loop) | 1:30 | brief §1 e §3 (18 produtores, Sul de Minas e Mantiqueira, 7 dias, cartão do produtor) |
| 4 | tracao | Em 12 meses, saímos de 900 para 2.400 assinantes | O produto já vende e se paga todo mês | `countUp` em 4 métricas | 1:45 | brief §4. Só há dois pontos (900 e 2.400): **não** desenhar curva mensal. Churn de 4,5% aparece no slide |
| 5 | plano-escritorio | O plano Escritório começa em 3 kg de café por mês | Como o B2B funciona na prática, passo a passo | `stepper` (clicável, loop automático) + `reveal` por painel; o fato de cada etapa fica no botão, para aparecer no PDF | 1:30 | brief §3. Preço por kg, margem e custo do moedor emprestado: [A CONFIRMAR COM A EMPRESA] |
| 6 | mercado | A meta é atender 300 empresas em 18 meses | A meta é alcançável dentro do mercado disponível | `drawPath` (3 círculos concêntricos) + `reveal` dos rótulos; `countUp` só depois de ter dados | 1:15 | Meta: brief §5. Todos os números de mercado: [DADO A PESQUISAR]. Título só afirma a meta enquanto não houver dado; com a pesquisa, pode voltar a dizer "fatia pequena" se a conta confirmar |
| 7 | time | O time que chegou a 2.400 assinantes vai abrir o B2B | Quem executa, e quem chega com o investimento | `reveal` (cards, `stagger` 0.1), sem loop | 1:00 | Nomes, papéis e experiência em vendas B2B: [A CONFIRMAR COM A EMPRESA] |
| 8 | investimento | Com R$ 1,5 milhão, chegamos a 300 empresas em 18 meses | Quanto pedimos e para onde vai cada real | `countUp` (R$ 1,5 mi e cada %) + `reveal` das 4 linhas; barras estáticas (nenhuma receita anima `scaleX`) | 1:45 | brief §5. Participação oferecida, valuation e projeção de receita B2B: [A CONFIRMAR COM A EMPRESA] |
| 9 | fechamento | Torrado na segunda, na sua mesa na sexta. | Recapitular em 3 pontos e abrir a conversa | `splitChars` + `reveal`; QR estático | 1:15 | Repete a frase da capa. Contato e link do deck: [A CONFIRMAR COM A EMPRESA] |

**Tempo total: 12:00** (0:30 + 1:30 + 1:30 + 1:45 + 1:30 + 1:15 + 1:00 + 1:45 + 1:15).
As perguntas dos investidores não estão nesse tempo; combine antes quanto tempo a reunião tem para elas.

## Notas do palestrante

### 1 · capa
- "Eu sou [NOME], da Grão Austral. Somos uma torrefação de Florianópolis, desde 2023."
- "Em uma frase: café torrado na segunda chega na mesa do escritório na sexta, e cada pacote diz de qual fazenda veio."
- "Vim pedir R$ 1,5 milhão para levar isso a 300 empresas." Diga o pedido logo, sem suspense.

### 2 · problema
- Fale do ponto de vista do gestor de RH ou de escritório, que quer oferecer café melhor como benefício.
- Card a card: café de supermercado é barato, mas não tem frescor nem origem. Cápsula é prática, mas cara por xícara e gera lixo. Clubes de assinatura têm bom produto, mas só atendem a casa.
- O último bloco acende: só a Grão Austral junta frescor, origem e plano para escritório.
- Não cite marcas. Não diga números de custo por xícara até a pesquisa trazer a fonte.

### 3 · solucao
- Acompanhe o pacote: 18 pequenos produtores do Sul de Minas e da Serra da Mantiqueira → torra em lotes pequenos em Florianópolis → entrega com no máximo 7 dias de torra → copa do escritório.
- Mostre (ou entregue na mesa) o cartão que vai em cada pacote, com a história do produtor. Na reunião presencial, o objeto físico fala mais que o slide.
- "Pagamos acima do preço de mercado aos produtores." Esse é um valor da empresa; se perguntarem quanto acima, a resposta é [A CONFIRMAR COM A EMPRESA].

### 4 · tracao
- 900 → 2.400 assinantes em 12 meses: cerca de 2,7 vezes (+167%).
- R$ 168 mil de receita recorrente por mês (2.400 × R$ 70), cerca de R$ 2 milhões por ano no ritmo atual. Os dois valores são contas feitas a partir do brief.
- Churn de 4,5% ao mês: diga antes que perguntem. Nesse ritmo, cerca de 42% de uma turma de assinantes sai em 12 meses. Prepare a resposta sobre como o B2B ajuda aqui; a hipótese de que contratos com empresas cancelam menos precisa de dado: [DADO A PESQUISAR].
- 18 produtores parceiros: a oferta acompanha a demanda? Capacidade atual de torra em kg/mês: [A CONFIRMAR COM A EMPRESA].

### 5 · plano-escritorio
- Clique em cada etapa: a empresa assina a partir de 3 kg/mês → recebe um moedor emprestado → recebe café torrado na semana → cada entrega traz o cartão do produtor para a copa.
- O que os investidores vão querer saber: preço por kg, margem por empresa, custo e reposição do moedor, tempo de venda B2B. Tudo [A CONFIRMAR COM A EMPRESA] e precisa estar na ponta da língua.
- Ponte com o slide 4: no B2C, o plano Essencial sai a R$ 49 por 250 g (R$ 196/kg). Não projete o preço B2B a partir disso sem a empresa confirmar.

### 6 · mercado
- Três círculos: empresas com escritório no Sul (PR, SC, RS) → as que oferecem café como benefício → nossa meta de 300 em 18 meses.
- Números dos dois círculos externos: [DADO A PESQUISAR]. Onde procurar (sugestão, conferir antes de usar): cadastros oficiais de empresas por porte e estado, associações do setor de café sobre consumo e sobre o mercado de cafés especiais.
- Só diga "fatia pequena" se a conta com os dados pesquisados confirmar.

### 7 · time
- Quem está na sala e o que cada um já fez para chegar a 2.400 assinantes: [A CONFIRMAR COM A EMPRESA].
- Seja direto sobre a lacuna: 45% do dinheiro vai para equipe comercial B2B. Diga quem será contratado e o perfil buscado.

### 8 · investimento
- R$ 1,5 milhão dividido assim (contas a partir dos percentuais do brief):
  - 45%, R$ 675 mil: equipe comercial B2B e marketing
  - 30%, R$ 450 mil: nova torradeira e ampliação da produção
  - 15%, R$ 225 mil: tecnologia (plataforma de assinatura e portal para empresas)
  - 10%, R$ 150 mil: capital de giro
- Amarre com a meta: 300 empresas em 18 meses.
- Ainda faltam participação oferecida, valuation, prazo que o dinheiro cobre e receita B2B esperada: [A CONFIRMAR COM A EMPRESA]. Sem isso, a conversa trava aqui.

### 9 · fechamento
- Três pontos: (1) o produto já vende, com 2.400 assinantes; (2) o escritório não tem opção que seja fresca e rastreável ao mesmo tempo; (3) R$ 1,5 milhão leva o café a 300 empresas em 18 meses.
- Sugestão para a reunião presencial: terminar servindo o café, com o cartão do produtor ao lado da xícara.
- QR com o link do deck (versão celular) e contato: [A CONFIRMAR COM A EMPRESA].

## Pendências antes de construir os slides

**[DADO A PESQUISAR]** (externo, precisa de fonte citada no rodapé do slide)
1. Custo por xícara de café em cápsula em escritórios, comparado ao café em grão (slide 2).
2. Resíduo gerado por cápsulas (slide 2). Opcional: só entra se houver fonte.
3. Número de empresas com escritório no PR, SC e RS, por porte (slide 6).
4. Fatia dessas empresas que oferece café aos funcionários e quanto gasta (slide 6).
5. Tamanho do mercado de cafés especiais no Brasil (slide 6, opcional).
6. Churn de assinaturas B2B comparado ao B2C, para sustentar a hipótese do slide 4.

**[A CONFIRMAR COM A EMPRESA]** (interno, o brief não traz)
1. Nome, cargo e trajetória de quem apresenta e do time (slides 1 e 7).
2. Preço por kg do plano Escritório, margem e custo do moedor emprestado (slide 5).
3. Capacidade atual de torra e a capacidade com a nova torradeira (slides 4 e 8).
4. Quanto acima do preço de mercado se paga aos produtores (slide 3).
5. Participação oferecida, valuation, prazo coberto pelo investimento e projeção de receita B2B (slide 8).
6. Contato, link e QR do deck (slide 9).

## Observações para a construção
- Nada de gradientes chamativos, ícones genéricos ou emojis (brief §8). Nos marcadores da matriz, use o grão de café do logo em vez de ✓.
