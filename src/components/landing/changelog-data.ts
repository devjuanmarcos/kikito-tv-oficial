/* ──────────────────────────────────────────────────────────────────────────
 * Changelog público do Kikito. Uma entrada por mudança visível pro usuário
 * (componente novo, categoria nova, melhoria real, correção notável).
 *
 * REGRA: toda vez que algo novo for entregue no site (componente, categoria,
 * página, melhoria visível), adicionar 1 entrada aqui NO MESMO commit —
 * ver a seção "Changelog público" no CLAUDE.md da raiz pro fluxo completo.
 * Não é changelog técnico (não listar refactor interno, fix de teste, etc.)
 * — é o que um usuário do Kikito CN realmente quer saber que mudou.
 *
 * Ordem: mais recente primeiro. `date` no formato ISO "AAAA-MM-DD" (a página
 * agrupa por mês/ano sozinha a partir disso — não precisa agrupar aqui).
 * ────────────────────────────────────────────────────────────────────────── */

export type ChangelogCategory = "novo" | "melhoria" | "correcao";

export interface ChangelogEntry {
  /** slug único, vira #id da entrada na página (link direto/âncora) */
  id: string;
  date: string;
  category: ChangelogCategory;
  title: string;
  body: string;
  /** link opcional pra página do componente/recurso no catálogo */
  href?: string;
}

export const CHANGELOG_CATEGORY_LABEL: Record<ChangelogCategory, string> = {
  novo: "✨ Novo",
  melhoria: "🛠️ Melhoria",
  correcao: "🐛 Correção",
};

export const CHANGELOG: ChangelogEntry[] = [
  {
    id: "aceternity-batch-12-13",
    date: "2026-09-10",
    category: "novo",
    title: "Componentes 3D: Canvas Reveal Effect e 3D Globe",
    body: "Primeiros componentes 3D do catálogo, sobre Three.js: um campo de dots que se revela por shader (cores configuráveis) para fundos de hero, e um globo terrestre com marcadores-foto em pinos, atmosfera e rotação automática. Opt-in pesado — só carregam a biblioteca 3D nas páginas que os usam.",
    href: "/pt/cn/display/3d-globe",
  },
  {
    id: "aceternity-batch-11",
    date: "2026-09-09",
    category: "novo",
    title: "Sparkles — campo de partículas configurável",
    body: "Campo de partículas cintilantes movido pelo motor tsparticles: dá para ajustar densidade, velocidade do brilho, tamanho e cor. Clicar adiciona mais partículas.",
    href: "/pt/cn/backgrounds/sparkles",
  },
  {
    id: "aceternity-batch-10",
    date: "2026-09-09",
    category: "novo",
    title: "World Map — mapa-múndi com arcos animados",
    body: "Mapa-múndi pontilhado com arcos que se desenham entre coordenadas e pontos que pulsam nas pontas. Bom para mostrar conexões, rotas ou presença global.",
    href: "/pt/cn/display/world-map",
  },
  {
    id: "aceternity-batch-09",
    date: "2026-09-08",
    category: "novo",
    title: "2 componentes novos inspirados na Aceternity UI",
    body: "Campo de busca cujo texto se desfaz em pixels ao apertar Enter, com frase de placeholder que gira; e uma navbar que encolhe ao rolar a página — ganha desfoque de fundo, sombra de vidro e largura reduzida com física de mola.",
    href: "/pt/cn/inputs/placeholders-and-vanish-input",
  },
  {
    id: "aceternity-batch-08",
    date: "2026-09-08",
    category: "novo",
    title: "6 componentes novos inspirados na Aceternity UI",
    body: "Texto grudado que troca de conteúdo conforme rola, grade de imagens com parallax, hero de produtos com cards deslizando, carrossel de depoimentos com pilha de fotos, tooltip que segue o cursor sem sair da tela e um botão de busca que se dissolve num campo.",
    href: "/pt/cn/display/animated-testimonials",
  },
  {
    id: "aceternity-batch-07",
    date: "2026-09-08",
    category: "novo",
    title: "7 componentes de interação novos inspirados na Aceternity UI",
    body: "Lupa que amplia sob o cursor, card cujo texto entra pela borda de onde o mouse veio, cards de depoimento rolando em loop, faixa fixa que some no scroll, monitor 3D que se endireita conforme rola, grade de imagens em perspectiva e um slider de imagens em tela cheia.",
    href: "/pt/cn/display/lens",
  },
  {
    id: "aceternity-batch-06",
    date: "2026-09-08",
    category: "novo",
    title: "4 botões e navbars animados novos inspirados na Aceternity UI",
    body: "Botão com um ponto de luz percorrendo a borda, botão cuja borda acende e salta entre os lados, barra de navegação que some ao rolar pra baixo e volta ao rolar pra cima, e uma navbar com mega-menu que abre no hover.",
    href: "/pt/cn/inputs/moving-border",
  },
  {
    id: "aceternity-batch-05",
    date: "2026-09-08",
    category: "novo",
    title: "7 fundos e efeitos especiais novos inspirados na Aceternity UI",
    body: "Fundo de ondas em canvas, glow de lâmpada atrás de títulos, holofote duplo animado, texto revelado por uma máscara que segue o cursor, fundo de pontos que acende no hover, trilhas SVG que se desenham no scroll e uma borda com glow que aponta pro mouse.",
    href: "/pt/cn/backgrounds/lamp-container",
  },
  {
    id: "aceternity-batch-04",
    date: "2026-09-08",
    category: "novo",
    title: "9 cards animados novos inspirados na Aceternity UI",
    body: "Card holográfico com brilho de foil, card 3D com elementos flutuando em profundidade, card de cometa com reflexo que segue o mouse, card que você arremessa pela tela, pin 3D estilo marcador de mapa, grade de imagens que expande ao clicar, carrossel que abre os cards em tela cheia e mais.",
    href: "/pt/cn/display/glare-card",
  },
  {
    id: "aceternity-batch-03",
    date: "2026-09-08",
    category: "novo",
    title: "8 efeitos de texto novos inspirados na Aceternity UI",
    body: "Texto que se digita palavra a palavra, decodifica de letrinhas embaralhadas, ondula como desenho à mão, revela um segundo texto ao passar o mouse, troca palavras numa caixa animada, pisca em cores e mais. Três deles também entram como efeitos do componente Text Effect (generate, flip, rainbow).",
    href: "/pt/cn/display/text-reveal-card",
  },
  {
    id: "aceternity-batch-02",
    date: "2026-09-08",
    category: "novo",
    title: "12 fundos animados novos inspirados na Aceternity UI",
    body: "Aurora boreal, feixes de luz que colidem e explodem em partículas, grade isométrica de caixas que acendem no hover, vórtice de partículas, ondulação a partir da célula clicada, linhas curvas animadas, gradientes que seguem o cursor e mais. Quase todos entram na categoria Backgrounds — prontos pra hero e páginas de marketing.",
    href: "/pt/cn/backgrounds/aurora-background",
  },
  {
    id: "macbook-scroll",
    date: "2026-09-03",
    category: "novo",
    title: "Macbook Scroll — mockup de notebook animado",
    body: "Notebook que abre a tela conforme você rola a página, com teclado e trackpad desenhados em CSS. Ótimo pra hero de página de produto.",
    href: "/pt/cn/display/macbook-scroll",
  },
  {
    id: "aceternity-batch-01",
    date: "2026-09-03",
    category: "novo",
    title: "14 componentes novos inspirados na Aceternity UI",
    body: "Teclado virtual interativo, terminal que digita comandos de verdade, preview de link com screenshot ao vivo, cluster de avatares com tooltip de mola, cards que expandem em tela cheia, campo de estrelas cadentes e mais — além de 5 novas variantes de loading no Spinner e uma linha do tempo que se desenha conforme você rola a página.",
    href: "/pt/cn/display/keyboard",
  },
  {
    id: "chat-kit",
    date: "2026-09-03",
    category: "novo",
    title: "Categoria Chat — 5 componentes para UI de conversa",
    body: "Marker, Bubble, Message, Attachment e Message Scroller. Primitivas de composição pra montar qualquer chat: bolhas com 7 variações de cor, scroller que segue o fim da conversa sozinho enquanto chega mensagem nova, anexos com estado de upload.",
    href: "/pt/cn/chat/message",
  },
  {
    id: "direction",
    date: "2026-09-03",
    category: "novo",
    title: "Direction — suporte a texto LTR/RTL",
    body: "Contexto de direção de texto pra quem precisa suportar árabe, hebraico e outros idiomas da direita pra esquerda.",
    href: "/pt/cn/layout/direction",
  },
  {
    id: "questionnaire",
    date: "2026-09-03",
    category: "melhoria",
    title: "Survey Form ganha modo de 1 pergunta por vez",
    body: 'Nova opção layout="single": mostra uma pergunta por vez com barra de progresso e navegação Anterior/Próxima/Pular, em vez do formulário inteiro de uma vez.',
    href: "/pt/cn/inputs/survey-form",
  },
  {
    id: "headless-table",
    date: "2026-09-03",
    category: "novo",
    title: "Headless Table — tabela conectada ao TanStack Table",
    body: "Pra quem já usa @tanstack/react-table no projeto: uma casca visual completa (sort, seleção de linha, visibilidade de coluna, paginação) que se conecta direto na sua instância da tabela.",
    href: "/pt/cn/data/headless-table",
  },
  {
    id: "sidebar",
    date: "2026-09-03",
    category: "novo",
    title: "Sidebar — shell de aplicação completo",
    body: "Sidebar colapsável pra rail de ícones, sheet automático no mobile, atalho de teclado (Ctrl+B) e persistência de estado. A peça que faltava pra montar um dashboard inteiro.",
    href: "/pt/cn/layout/sidebar",
  },
  {
    id: "form",
    date: "2026-09-03",
    category: "novo",
    title: "Form — integração com React Hook Form",
    body: "Conecta qualquer input do Kikito CN ao react-hook-form com validação automática, mensagens de erro e acessibilidade (aria-invalid/aria-describedby) de graça.",
    href: "/pt/cn/inputs/form",
  },
  {
    id: "native-select",
    date: "2026-09-03",
    category: "novo",
    title: "Native Select — select nativo estilizado",
    body: "Pra quando você quer o picker nativo do celular em vez de um dropdown customizado — mesmo visual dos outros inputs, zero JavaScript de menu.",
    href: "/pt/cn/inputs/native-select",
  },
  {
    id: "toggle",
    date: "2026-09-03",
    category: "novo",
    title: "Toggle — botão de pressed/unpressed isolado",
    body: "Um botão sozinho que liga/desliga (favoritar, mudo, negrito numa barra de formatação) — sem precisar montar um grupo inteiro.",
    href: "/pt/cn/inputs/toggle",
  },
  {
    id: "backgrounds",
    date: "2026-08-30",
    category: "novo",
    title: "Categoria Backgrounds — fundos animados pra hero e marketing",
    body: "Gradiente escuro com ruído, grade 3D com feixes de luz e um fundo de balões físicos interativos. Três jeitos novos de dar vida a uma seção cheia de espaço vazio.",
    href: "/pt/cn/backgrounds/warp-background",
  },
  {
    id: "squish-pricing-card",
    date: "2026-08-30",
    category: "novo",
    title: "Squish Pricing Card",
    body: "Card de preço com fundo animado que reage ao hover — pensado pra página de planos que precisa chamar atenção sem exagerar.",
    href: "/pt/cn/display/squish-pricing-card",
  },
  {
    id: "dock",
    date: "2026-08-30",
    category: "novo",
    title: "Dock — dock estilo macOS",
    body: "Ícones que aumentam suavemente conforme o mouse se aproxima, igual ao dock do macOS. Curva de magnificação de verdade, não só um hover scale.",
    href: "/pt/cn/layout/dock",
  },
  {
    id: "radio-card-fix",
    date: "2026-08-30",
    category: "correcao",
    title: "Radio (variant card) alinhado corretamente",
    body: "Cards de um grupo de rádio com ícone e sem ícone agora ficam com o texto alinhado na mesma altura. Também ganhou indicador de seleção visível.",
    href: "/pt/cn/inputs/radio",
  },
];
