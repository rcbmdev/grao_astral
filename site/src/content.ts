// content.ts — todo o texto da página, tirado de ../../brief.md (a seção de origem está em cada bloco).
// Regras: não inventar dados; o que falta vira [A CONFIRMAR COM A EMPRESA]; tom do brief §7
// (caloroso, direto, frases curtas, sem jargão). Receita, ticket e churn são internos: não entram aqui.

export const marca = {
  nome: 'Grão Austral',
  nomeCompleto: 'Grão Austral Cafés Especiais',
  cidade: 'Florianópolis (SC)',
  fundacao: 2023,
}

export const nav = [
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#planos', label: 'Planos' },
  { href: '#empresas', label: 'Para empresas' },
  { href: '#perguntas', label: 'Perguntas' },
]

// 1 · Início — brief §7 (frase-exemplo do tom de voz) e os 4 atos do roteiro de rolagem (roteiro_scroll.md).
// O título de cada ato vem do roteiro; a linha de apoio, só de fatos do brief (§1, §3 e valores).
export const inicio = {
  kicker: 'Cafés especiais · Florianópolis',
  titulo: 'Torrado na segunda, na sua mesa na sexta.',
  atos: [
    {
      numero: '01', nome: 'Origem',
      titulo: 'Do pé de café na Mantiqueira',
      apoio: 'Compramos de 18 pequenos produtores do Sul de Minas e da Serra da Mantiqueira, e pagamos acima do preço de mercado.',
    },
    {
      numero: '02', nome: 'Torra',
      titulo: 'Torrado na semana em que você recebe',
      apoio: 'Torra em pequenos lotes, em Florianópolis. Nenhum café sai daqui com mais de 7 dias de torra.',
    },
    {
      numero: '03', nome: 'Produto',
      titulo: 'Escolha seu plano',
      apoio: 'De 1 a 4 pacotes de 250 g por mês, a partir de R$ 49.',
      link: { href: '#planos', label: 'Ver os planos' },
    },
    {
      numero: '04', nome: 'Para empresas',
      titulo: 'Café especial no seu escritório',
      apoio: 'Plano Escritório: a partir de 3 kg por mês, com moedor emprestado.',
      link: { href: '#empresas', label: 'Café para empresas' },
    },
  ] as { numero: string; nome: string; titulo: string; apoio: string; link?: { href: string; label: string } }[],
  /** imagens do estado final de cada ato (geradas por npm run imagens:atos), para o celular e o movimento reduzido */
  imagens: [
    'Pacote de café Grão Austral visto de cima, com grãos de café caídos em volta',
    'Pacote de café Grão Austral virando sob uma luz quente cor de terracota',
    'Pacote de café Grão Austral visto de perto, com o logo em creme na frente e grãos em volta',
    'Pacote de café Grão Austral em pé, ao lado de uma pilha de pacotes iguais',
  ],
}

// 2 · Como funciona — brief §1 (origem, torra, assinatura), §3 (cartão do produtor) e valor "Frescor"
export const comoFunciona = {
  kicker: 'Como funciona',
  titulo: 'Do produtor à sua xícara com até 7 dias de torra',
  etapas: [
    { titulo: 'Produtor', texto: 'Pequenos produtores do Sul de Minas e da Serra da Mantiqueira.' },
    { titulo: 'Torra', texto: 'Em pequenos lotes, na nossa torrefação em Florianópolis.' },
    { titulo: 'Entrega', texto: 'Nenhum café sai daqui com mais de 7 dias de torra.' },
    { titulo: 'Sua casa ou escritório', texto: 'Com um cartão contando a história do produtor e sugestões de preparo.' },
  ],
}

// 3 · Valores — brief §1 (valores)
export const valores = {
  kicker: 'No que a gente acredita',
  titulo: 'Você sabe de onde vem o café que está tomando',
  itens: [
    { titulo: 'Rastreabilidade', texto: 'Você sabe de qual fazenda vem cada pacote.' },
    { titulo: 'Frescor', texto: 'Nenhum café sai com mais de 7 dias de torra.' },
    { titulo: 'Relação justa', texto: 'Pagamos acima do preço de mercado aos produtores parceiros.' },
  ],
}

// 4 · Planos — brief §3 (tabela de planos B2C)
export const planos = {
  kicker: 'Planos',
  titulo: 'Escolha quanto café chega por mês',
  itens: [
    { nome: 'Essencial', conteudo: '1 pacote de 250 g', preco: 49 },
    { nome: 'Clássico', conteudo: '2 pacotes de 250 g, de origens diferentes', preco: 79 },
    { nome: 'Família', conteudo: '4 pacotes de 250 g', preco: 139 },
  ],
  todos: 'Todos os pacotes vêm com um cartão contando a história do produtor e sugestões de preparo.',
  assinar: '[Link de assinatura a confirmar com a empresa]',
}

// 5 · Para empresas — brief §2 (público B2B), §3 (plano Escritório) e §1 (visão)
export const empresas = {
  kicker: 'Para empresas',
  titulo: 'Café especial no escritório e na cafeteria',
  plano: {
    nome: 'Plano Escritório',
    itens: ['A partir de 3 kg de café por mês', 'Moedor emprestado, sem comprar equipamento', 'Cartão do produtor em cada pacote'],
    preco: 'Preço sob consulta',
  },
  publicos: [
    { titulo: 'Escritórios', texto: 'Para gestores de escritório e de RH que querem melhorar o café da empresa como benefício.' },
    { titulo: 'Cafeterias', texto: 'Para donos de cafeterias independentes que procuram um fornecedor confiável de café especial.' },
  ],
  visao: 'Queremos ser a marca de café especial preferida dos escritórios do Sul do Brasil até 2028.',
  contato: '[Contato comercial a confirmar com a empresa]',
}

// 6 · Números — brief §4 (só os números públicos) e §1 (fundação)
export const numeros = {
  kicker: 'Quem já recebe nosso café',
  titulo: 'Todo mês, café fresco para 2.400 assinantes',
  itens: [
    { valor: '2.400', rotulo: 'assinantes ativos', contar: true },
    { valor: '18', rotulo: 'produtores parceiros', contar: true },
    { valor: '2023', rotulo: 'ano de fundação, em Florianópolis', contar: false },
  ],
}

// 7 · Perguntas frequentes — 5 perguntas respondidas só com o brief (§1, §2 e §3)
export const perguntas = {
  kicker: 'Perguntas frequentes',
  titulo: 'O que as pessoas perguntam antes de assinar',
  itens: [
    {
      pergunta: 'De onde vem o café?',
      resposta:
        'De pequenos produtores parceiros do Sul de Minas e da Serra da Mantiqueira. Cada pacote traz um cartão contando a história do produtor, e você sabe de qual fazenda ele veio.',
    },
    {
      pergunta: 'Quão fresco o café chega?',
      resposta:
        'Torramos em pequenos lotes, em Florianópolis, e nenhum café sai com mais de 7 dias de torra. É torrado na segunda e está na sua mesa na sexta.',
    },
    {
      pergunta: 'Preciso entender de café para assinar?',
      resposta:
        'Não. O cartão que vai em cada pacote traz sugestões de preparo, em palavras simples, sem termos técnicos.',
    },
    {
      pergunta: 'Quais são os planos e quanto custam?',
      resposta:
        'Essencial: 1 pacote de 250 g por R$ 49 por mês. Clássico: 2 pacotes de 250 g, de origens diferentes, por R$ 79. Família: 4 pacotes de 250 g por R$ 139.',
    },
    {
      pergunta: 'Vocês atendem empresas e cafeterias?',
      resposta:
        'Sim. O plano Escritório começa em 3 kg de café por mês, com moedor emprestado, e o preço é sob consulta. Também atendemos cafeterias independentes que procuram um fornecedor de café especial.',
    },
  ],
}

// Rodapé — brief (aviso de dados fictícios)
export const rodape = {
  aviso: 'Empresa e números fictícios, criados para fins didáticos.',
  contato: '[Contato e redes sociais a confirmar com a empresa]',
}

export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
