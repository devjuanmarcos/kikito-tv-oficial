export type CnGroup =
  | "tokens"
  | "inputs"
  | "display"
  | "data"
  | "feedback"
  | "layout"
  | "overlays"
  | "charts"
  | "backgrounds"
  | "chat";

export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  description: string;
}

export type CnStatus = "stable" | "beta" | "dev";

/** A variant of a Super component (absorbed sub-component or prop value). */
export interface CnVariantMeta {
  /** Prop that activates this variant (e.g. "mode", "type", "variant"). */
  prop: string;
  /** Value of the prop (e.g. "multi", "number", "outline"). */
  value: string;
  /** Human label shown in the variant selector / search chip. */
  label: string;
  /** Development status; "dev" renders an "Em desenvolvimento" badge. */
  status: CnStatus;
  /** Optional note shown next to the badge. */
  note?: string;
  /** Extra search terms that resolve to this variant (e.g. legacy names). */
  aliases?: string[];
}

export interface CnComponentMeta {
  name: string;
  title: string;
  group: CnGroup;
  description: string;
  /** Relative path from project root to main component file */
  filePath?: string;
  /** npm packages required beyond react */
  dependencies?: string[];
  /** Internal path aliases required (e.g. '@/lib/utils') */
  peerDeps?: string[];
  /** Other Kikito CN components this one renders internally (e.g. 'button'). */
  registryDeps?: string[];
  props?: PropDoc[];
  /** TSX usage example shown in the docs */
  usage?: string;
  /** Overall maturity of the component; default "stable". */
  status?: CnStatus;
  /** Variants this Super component exposes (selector + search). */
  variants?: CnVariantMeta[];
  /** Legacy component names this Super absorbs — hidden from sidebar nav, kept in search. */
  absorbs?: string[];
  /** Extra free-form search keywords. */
  keywords?: string[];
}

/** Returns the usage example for a component (manual → map → auto-generated fallback) */
/** Nomes de prop que nunca entram no exemplo sintetizado (estilo/handler/callback). */
const USAGE_SKIP_PROP_NAMES = new Set(["className", "style", "children"]);

/** Extrai o primeiro literal de uma union de strings (ex.: "'sm' | 'md' | 'lg'" -> "sm"). */
function firstUnionLiteral(type: string): string | undefined {
  const match = type.match(/'([^']+)'/);
  return match?.[1];
}

/** Valor de placeholder plausível pra uma string comum, baseado no nome da prop. */
function placeholderForStringProp(name: string): string {
  const n = name.toLowerCase();
  if (n === "label") return "Label";
  if (n === "placeholder") return "Digite aqui…";
  if (n === "title") return "Título";
  if (n === "description" || n === "helpertext" || n === "helpText") return "Texto de apoio";
  if (n === "value" || n === "defaultvalue") return "Exemplo";
  if (n === "name") return "exemplo";
  return "Exemplo";
}

/** JSX attribute string pra uma prop (ex.: ` intent="primary"` ou ` disabled`), ou undefined se não plausível de sintetizar. */
function usageAttrFor(prop: PropDoc): string | undefined {
  const { name, type } = prop;
  if (USAGE_SKIP_PROP_NAMES.has(name)) return undefined;
  if (type.includes("=>")) return undefined; // callback/handler — não fabricar função no exemplo
  if (type.endsWith("[]") || type.startsWith("Record<")) return undefined; // arrays/objetos complexos

  if (type === "boolean") return ` ${name}`;

  const literal = firstUnionLiteral(type);
  if (literal) return ` ${name}="${literal}"`;

  if (type === "number") {
    const n = prop.default && !Number.isNaN(Number(prop.default)) ? prop.default : "50";
    return ` ${name}={${n}}`;
  }

  if (type === "string") {
    const value =
      prop.default && prop.default !== "undefined"
        ? prop.default.replace(/^['"]|['"]$/g, "")
        : placeholderForStringProp(name);
    return ` ${name}="${value}"`;
  }

  // ReactNode/CSSProperties/tipos livres demais pra sintetizar com segurança
  return undefined;
}

/**
 * Gera um exemplo de uso real a partir de `props`: props obrigatórias primeiro,
 * completadas por até 2 props opcionais "ilustrativas" (union de strings, ex.
 * variant/intent/size) até um teto de 4 atributos — nunca inventa handlers,
 * className/style, nem tipos complexos (array/objeto/ReactNode livre).
 * Prioridade: `meta.usage` manual > `usageMap[meta.name]` (src/lib/cn-usage.ts) >
 * sintetizado a partir de `props` > fallback totalmente genérico (sem props documentadas).
 */
export function generateUsage(meta: CnComponentMeta, usageMap: Record<string, string> = {}): string {
  if (meta.usage) return meta.usage;
  if (usageMap[meta.name]) return usageMap[meta.name];

  const componentName = meta.title.replace(/\s+/g, "");
  const importPath = `@/components/ui/cn/${meta.name}/${componentName}`;
  const childProp = meta.props?.find((p) => p.name === "children");

  const required = (meta.props ?? []).filter((p) => p.required && p.name !== "children");
  const illustrative = (meta.props ?? [])
    .filter((p) => !p.required && p.name !== "children" && firstUnionLiteral(p.type))
    .slice(0, 2);

  const attrs = [...required, ...illustrative]
    .slice(0, 4)
    .map(usageAttrFor)
    .filter((a): a is string => !!a)
    .join("");

  // children: "ReactElement"/"React.ReactElement" = padrão trigger (Tooltip, Popover,
  // DropdownMenu...) — precisa de um elemento único clonável, texto solto quebra em
  // runtime (cloneElement numa string). Arrays ([ReactNode, ReactNode], ReactNode[])
  // são complexos demais pra sintetizar com segurança — deixa sem children (self-close).
  const children = childProp?.type.includes("ReactElement")
    ? `<button type="button">${meta.title}</button>`
    : childProp && !childProp.type.includes("[")
      ? meta.title
      : undefined;
  const tag = children
    ? `<${componentName}${attrs}>\n      ${children}\n    </${componentName}>`
    : `<${componentName}${attrs} />`;

  return `import { ${componentName} } from "${importPath}";\n\nexport function ${componentName}Example() {\n  return (\n    ${tag}\n  );\n}`;
}

export interface CnGroupMeta {
  id: CnGroup;
  label: string;
  description: string;
  icon: string;
}

export const CN_GROUPS: CnGroupMeta[] = [
  { id: "tokens", label: "Tokens", description: "Design tokens: cores, tipografia e escala visual", icon: "◈" },
  { id: "inputs", label: "Inputs", description: "Form controls and text entry", icon: "⌨️" },
  { id: "display", label: "Display", description: "Content presentation components", icon: "🎨" },
  { id: "data", label: "Data", description: "Tables, lists and data structures", icon: "📊" },
  { id: "feedback", label: "Feedback", description: "Status, alerts and notifications", icon: "💬" },
  { id: "layout", label: "Layout", description: "Structure and arrangement", icon: "🧩" },
  { id: "overlays", label: "Overlays", description: "Modals, popovers and menus", icon: "🪟" },
  { id: "charts", label: "Charts", description: "Data visualization", icon: "📈" },
  {
    id: "backgrounds",
    label: "Backgrounds",
    description: "Full-bleed decorative backdrops for hero/marketing sections",
    icon: "🌌",
  },
  {
    id: "chat",
    label: "Chat",
    description: "Composable primitives for building conversation/chat UIs",
    icon: "💭",
  },
];

export const CN_REGISTRY: CnComponentMeta[] = [
  {
    name: "colors",
    title: "Colors",
    group: "tokens",
    description: "Paleta de design tokens: brand intents, semantics, surfaces, texto e escala.",
    filePath: "src/components/ui/cn/tokens/ColorsTokens.tsx",
    props: [],
  },
  {
    name: "typography",
    title: "Typography",
    group: "tokens",
    description: "Escala tipográfica com font switcher, pesos e tokens de espaçamento.",
    filePath: "src/components/ui/cn/tokens/TypographyTokens.tsx",
    props: [],
  },
  {
    name: "banner",
    title: "Banner",
    group: "feedback",
    description: "Inline alert strip with intent variants, optional icon, action and dismiss.",
    filePath: "src/components/ui/cn/banner/Banner.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "intent",
        type: "'info' | 'success' | 'warning' | 'danger' | 'neutral'",
        default: "'info'",
        description: "Intenção semântica (define cor e ícone padrão)",
      },
      {
        name: "dismissible",
        type: "boolean",
        default: "false",
        description: "Exibe botão × para fechar o banner",
      },
      {
        name: "onDismiss",
        type: "() => void",
        default: "undefined",
        description: "Callback chamado ao fechar",
      },
      {
        name: "icon",
        type: "ReactNode",
        default: "undefined",
        description: "Ícone customizado (sobrescreve o padrão da intent)",
      },
      {
        name: "action",
        type: "ReactNode",
        default: "undefined",
        description: "Conteúdo de ação exibido à direita",
      },
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Conteúdo principal do banner",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "callout",
    title: "Callout",
    group: "display",
    description: "Block callout with soft / outline / solid appearances and close button.",
    filePath: "src/components/ui/cn/callout/Callout.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "intent",
        type: "'info' | 'success' | 'warning' | 'danger' | 'neutral'",
        default: "'info'",
        description: "Intenção semântica (cor e ícone padrão)",
      },
      {
        name: "appearance",
        type: "'soft' | 'outline' | 'solid'",
        default: "'soft'",
        description: "Estilo visual do callout",
      },
      {
        name: "title",
        type: "string",
        default: "undefined",
        description: "Título em negrito acima do conteúdo",
      },
      {
        name: "icon",
        type: "ReactNode",
        default: "undefined",
        description: "Ícone customizado",
      },
      {
        name: "onClose",
        type: "() => void",
        default: "undefined",
        description: "Exibe botão × e chama callback ao fechar",
      },
      {
        name: "action",
        type: "ReactNode",
        default: "undefined",
        description: "Área de ação abaixo do conteúdo",
      },
      {
        name: "children",
        type: "ReactNode",
        default: "undefined",
        description: "Conteúdo do callout",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "alert",
    title: "Alert",
    group: "feedback",
    description: "Block alert with 5 intents, 4 variants (soft/outline/solid/left-accent), title, icon and dismiss.",
    filePath: "src/components/ui/cn/alert/Alert.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "intent",
        type: "'info' | 'success' | 'warning' | 'danger' | 'neutral'",
        default: "'info'",
        description: "Intenção semântica",
      },
      {
        name: "variant",
        type: "'soft' | 'outline' | 'solid' | 'left-accent'",
        default: "'soft'",
        description: "Estilo visual do alert",
      },
      {
        name: "title",
        type: "string",
        default: "undefined",
        description: "Título em negrito",
      },
      {
        name: "icon",
        type: "ReactNode",
        default: "undefined",
        description: "Ícone customizado (sobrescreve o padrão)",
      },
      {
        name: "showIcon",
        type: "boolean",
        default: "true",
        description: "Exibe ou oculta o ícone de intent",
      },
      {
        name: "dismissible",
        type: "boolean",
        default: "false",
        description: "Exibe botão × para fechar",
      },
      {
        name: "onDismiss",
        type: "() => void",
        default: "undefined",
        description: "Callback ao fechar",
      },
      {
        name: "actions",
        type: "ReactNode",
        default: "undefined",
        description: "Área de ações abaixo do conteúdo",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do alert",
      },
      {
        name: "children",
        type: "ReactNode",
        default: "undefined",
        description: "Conteúdo principal do alert",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "card",
    title: "Card",
    group: "display",
    description:
      "Versatile card container with 5 variants, padding, radius, hover, link and glass/glow/tilt/spotlight/gradient-border effects.",
    filePath: "src/components/ui/cn/card/Card.tsx",
    peerDeps: ["@/lib/utils"],
    absorbs: ["glass-card", "glow-card", "tilt-card", "spotlight", "gradient-border"],
    keywords: [
      "glass",
      "glassmorphism",
      "glow",
      "tilt",
      "spotlight",
      "gradient border",
      "gradient-border",
      "effect",
      "efeito",
    ],
    variants: [
      {
        prop: "effect",
        value: "glass",
        label: "Glass",
        status: "stable",
        note: "Glassmorphism — absorvido pelo Super (ex-GlassCard).",
        aliases: ["glass", "glassmorphism", "glass-card"],
      },
      {
        prop: "effect",
        value: "glow",
        label: "Glow",
        status: "stable",
        note: "Glow que acompanha o mouse — absorvido pelo Super (ex-GlowCard).",
        aliases: ["glow", "glow-card"],
      },
      {
        prop: "effect",
        value: "tilt",
        label: "Tilt 3D",
        status: "stable",
        note: "Tilt 3D — absorvido pelo Super (ex-TiltCard).",
        aliases: ["tilt", "tilt-card", "3d"],
      },
      {
        prop: "effect",
        value: "spotlight",
        label: "Spotlight",
        status: "stable",
        note: "Spotlight radial — absorvido pelo Super (ex-Spotlight).",
        aliases: ["spotlight"],
      },
      {
        prop: "effect",
        value: "gradient-border",
        label: "Gradient border",
        status: "stable",
        note: "Borda gradiente animada — absorvido pelo Super (ex-GradientBorder).",
        aliases: ["gradient border", "gradient-border"],
      },
    ],
    props: [
      {
        name: "effect",
        type: "'none' | 'glass' | 'glow' | 'tilt' | 'spotlight' | 'gradient-border'",
        default: "'none'",
        description: "Efeito visual absorvido. 'none' mantém o card padrão",
      },
      {
        name: "blur",
        type: "number",
        default: "12",
        description: 'Intensidade do backdrop-blur em px (effect="glass")',
      },
      {
        name: "opacity",
        type: "number",
        default: "0.1",
        description: 'Opacidade do fundo translúcido (effect="glass")',
      },
      {
        name: "glowColor",
        type: "string",
        default: "'var(--ks-primary)'",
        description: 'Cor do brilho que segue o cursor (effect="glow")',
      },
      {
        name: "glowSize",
        type: "number",
        default: "400",
        description: 'Diâmetro do brilho radial em px (effect="glow")',
      },
      {
        name: "glowOpacity",
        type: "number",
        default: "0.14",
        description: 'Opacidade do brilho (effect="glow")',
      },
      {
        name: "maxTilt",
        type: "number",
        default: "15",
        description: 'Inclinação máxima em graus (effect="tilt")',
      },
      {
        name: "glare",
        type: "boolean",
        default: "true",
        description: 'Exibe o reflexo de brilho que segue o cursor (effect="tilt")',
      },
      {
        name: "colors",
        type: "string[]",
        default: "['var(--ks-violet)', 'var(--ks-primary)', 'var(--ks-kinpaku)', 'var(--ks-rose)']",
        description: 'Cores da borda gradiente (effect="gradient-border")',
      },
      {
        name: "borderWidth",
        type: "number",
        default: "2",
        description: 'Espessura da borda gradiente em px (effect="gradient-border")',
      },
      {
        name: "gradientVariant",
        type: "'spin' | 'pulse' | 'static'",
        default: "'spin'",
        description: 'Modo de animação da borda gradiente (effect="gradient-border")',
      },
      {
        name: "variant",
        type: "'default' | 'outlined' | 'elevated' | 'filled' | 'ghost'",
        default: "'default'",
        description: "Estilo visual do card",
      },
      {
        name: "padding",
        type: "'none' | 'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Padding interno",
      },
      {
        name: "radius",
        type: "'sm' | 'md' | 'lg' | 'xl'",
        default: "'md'",
        description: "Border-radius do card",
      },
      {
        name: "hoverable",
        type: "boolean",
        default: "false",
        description: "Aplica elevação no hover",
      },
      {
        name: "clickable",
        type: "boolean",
        default: "false",
        description: "Cursor pointer + foco acessível",
      },
      {
        name: "href",
        type: "string",
        default: "undefined",
        description: "Torna o card um elemento <a>",
      },
      {
        name: "onClick",
        type: "MouseEventHandler",
        default: "undefined",
        description: "Handler de clique",
      },
      {
        name: "children",
        type: "ReactNode",
        default: "undefined",
        description: "Conteúdo do card",
      },
    ],
  },
  {
    name: "code-block",
    title: "Code Block",
    group: "display",
    description: "Code block with filename tab, line numbers, copy button, scrollable maxHeight and multi-file tabs.",
    filePath: "src/components/ui/cn/code-block/CodeBlock.tsx",
    peerDeps: ["@/lib/utils"],
    registryDeps: ["button"],
    keywords: ["multi-file", "abas", "tabs", "arquivos"],
    variants: [
      {
        prop: "files",
        value: "CodeBlockFile[]",
        label: "Multi-arquivo",
        status: "stable",
        note: "Abas trocando entre arquivos diferentes ({ filename, code, language? }). Origem: shadcndashboard, aprovado em docs/component-import/variant-intake/DECISIONS.md #7 — abas por linguagem (curl/JS/Python do mesmo conteúdo) não entrou nesta rodada.",
      },
    ],
    props: [
      {
        name: "code",
        type: "string",
        description: "Código a ser exibido (modo single-file, ignorado quando `files` é passado)",
      },
      { name: "language", type: "string", description: "Label da linguagem exibido no topo (sem syntax highlight)" },
      { name: "filename", type: "string", description: "Nome do arquivo exibido no topo" },
      {
        name: "files",
        type: "CodeBlockFile[]",
        default: "undefined",
        description: "Modo multi-arquivo: { filename, code, language? }[] — renderiza abas no topo",
      },
      {
        name: "defaultFileIndex",
        type: "number",
        default: "0",
        description: "Aba ativa inicial em modo `files` (uncontrolled)",
      },
      { name: "showLineNumbers", type: "boolean", default: "false", description: "Exibe numeração de linhas" },
      { name: "maxHeight", type: "number", description: "Altura máxima em px com scroll vertical" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "avatar",
    title: "Avatar",
    group: "display",
    description:
      "User avatar with image, initials, icon, status dot, 6 sizes, 3 shapes, optional clickable/selectable mode with hover/tap animation, and a lightweight children-composition group mode.",
    filePath: "src/components/ui/cn/avatar/Avatar.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    // NÃO absorve avatar-group de fato — são duas implementações paralelas com APIs diferentes
    // (esta é children-composition; avatar-group é data-driven via prop `avatars`). Ver nota no Avatar.tsx.
    keywords: ["avatar group", "stacked", "empilhado", "overflow", "+N"],
    props: [
      {
        name: "src",
        type: "string",
        default: "undefined",
        description: "URL da imagem",
      },
      {
        name: "alt",
        type: "string",
        default: "undefined",
        description: "Texto alternativo da imagem",
      },
      {
        name: "name",
        type: "string",
        default: "undefined",
        description: "Nome do usuário (gera iniciais como fallback)",
      },
      {
        name: "icon",
        type: "ReactNode",
        default: "undefined",
        description: "Ícone fallback quando não há imagem nem nome",
      },
      {
        name: "size",
        type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'",
        default: "'md'",
        description: "Tamanho do avatar",
      },
      {
        name: "variant",
        type: "'circle' | 'rounded' | 'square'",
        default: "'circle'",
        description: "Forma do avatar",
      },
      {
        name: "status",
        type: "'online' | 'offline' | 'away' | 'busy' | 'none'",
        default: "'none'",
        description: "Indicador de presença",
      },
      {
        name: "onClick",
        type: "() => void",
        description:
          "Torna o avatar clicável (vira <button>, ganha micro-interação de hover/tap). Sem isso, continua <span> decorativo",
      },
      {
        name: "selected",
        type: "boolean",
        description: "Estado selecionado (anel de destaque) — só tem efeito quando `onClick` está presente",
      },
      {
        name: "label",
        type: "string",
        description: "Nome acessível do botão quando clicável. Recomendado sempre informar junto de `onClick`",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "checklist",
    title: "Checklist",
    group: "display",
    description: "Interactive task checklist with progress bar, strikethrough and 4 intent colors.",
    filePath: "src/components/ui/cn/checklist/Checklist.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "items",
        type: "ChecklistItem[]",
        required: true,
        description: "Lista de tarefas: { id, label, checked?, description? }",
      },
      {
        name: "onChange",
        type: "(items: ChecklistItem[]) => void",
        default: "undefined",
        description: "Callback quando um item é marcado/desmarcado",
      },
      {
        name: "showProgress",
        type: "boolean",
        default: "true",
        description: "Exibe barra de progresso no topo",
      },
      {
        name: "intent",
        type: "'primary' | 'success' | 'warning' | 'danger'",
        default: "'primary'",
        description: "Cor dos checkmarks e barra de progresso",
      },
      {
        name: "strikethrough",
        type: "boolean",
        default: "true",
        description: "Aplica tachado nos itens marcados",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "breadcrumb",
    title: "Breadcrumb",
    group: "display",
    description: "Navigation breadcrumb with separator, icon support, max-items collapse and 3 sizes.",
    filePath: "src/components/ui/cn/breadcrumb/Breadcrumb.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "items",
        type: "BreadcrumbItem[]",
        required: true,
        description: "Lista de itens: { label, href?, onClick?, icon? }",
      },
      {
        name: "separator",
        type: "ReactNode",
        default: "chevron-right icon",
        description: "Separador entre os itens",
      },
      {
        name: "maxItems",
        type: "number",
        default: "undefined",
        description: "Colapsa itens intermediários com '...' ao exceder",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do texto e ícones",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro elemento nav raiz",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro elemento nav raiz",
      },
    ],
  },
  {
    name: "copy-button",
    title: "Copy Button",
    group: "display",
    description: "One-click copy button with success feedback, 3 variants and configurable timeout.",
    filePath: "src/components/ui/cn/copy-button/CopyButton.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "text",
        type: "string",
        required: true,
        description: "Texto a ser copiado para a área de transferência",
      },
      {
        name: "label",
        type: "string",
        default: "'Copy'",
        description: "Texto do botão antes de copiar",
      },
      {
        name: "successLabel",
        type: "string",
        default: "'Copied!'",
        description: "Texto exibido após cópia bem-sucedida",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do botão",
      },
      {
        name: "variant",
        type: "'outline' | 'ghost' | 'solid'",
        default: "'outline'",
        description: "Estilo visual do botão",
      },
      {
        name: "timeout",
        type: "number",
        default: "2000",
        description: "Duração (ms) do estado de sucesso",
      },
      {
        name: "onCopy",
        type: "() => void",
        default: "undefined",
        description: "Callback chamado após a cópia",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro botão",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro botão",
      },
    ],
  },
  {
    name: "gauge",
    title: "Gauge",
    group: "charts",
    description: "Circular gauge/progress indicator with 5 intents, 3 sizes, label and value display.",
    filePath: "src/components/ui/cn/gauge/Gauge.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "value",
        type: "number",
        required: true,
        description: "Valor atual",
      },
      {
        name: "max",
        type: "number",
        default: "100",
        description: "Valor máximo",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do gauge",
      },
      {
        name: "intent",
        type: "'default' | 'primary' | 'success' | 'warning' | 'danger'",
        default: "'primary'",
        description: "Cor do arco via token de intent",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Texto abaixo do valor",
      },
      {
        name: "showValue",
        type: "boolean",
        default: "true",
        description: "Exibe o valor percentual no centro",
      },
    ],
  },
  {
    name: "skill-bar",
    title: "Skill Bar",
    group: "charts",
    description: "Animated horizontal skill/progress bars with labels, values, intents and sub-labels.",
    filePath: "src/components/ui/cn/skill-bar/SkillBar.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "skills",
        type: "SkillItem[]",
        required: true,
        description: "Lista de habilidades: { label, value, max?, intent?, sublabel? }",
      },
      {
        name: "animate",
        type: "boolean",
        default: "true",
        description: "Anima o preenchimento ao entrar na viewport",
      },
      {
        name: "showValues",
        type: "boolean",
        default: "true",
        description: "Exibe percentual à direita de cada barra",
      },
      {
        name: "height",
        type: "number",
        default: "8",
        description: "Espessura das barras em px",
      },
      {
        name: "intent",
        type: "'primary' | 'success' | 'warning' | 'danger' | 'secondary'",
        default: "'primary'",
        description: "Intent padrão para barras sem intent próprio",
      },
    ],
  },
  {
    name: "table-of-contents",
    title: "Table of Contents",
    group: "layout",
    description: "Hierarchical TOC navigator with scroll-aware active highlighting and depth control.",
    filePath: "src/components/ui/cn/table-of-contents/TableOfContents.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "items",
        type: "TocItem[]",
        required: true,
        description: "Itens do índice: { id, label, level: 1|2|3|4 }",
      },
      {
        name: "title",
        type: "string",
        default: "undefined",
        description: "Cabeçalho acima do índice",
      },
      {
        name: "activeId",
        type: "string",
        default: "undefined",
        description: "ID do item ativo (controlled)",
      },
      {
        name: "onItemClick",
        type: "(id: string) => void",
        default: "undefined",
        description: "Callback ao clicar em um item",
      },
      {
        name: "maxDepth",
        type: "1 | 2 | 3 | 4",
        default: "3",
        description: "Profundidade máxima de headings exibidos",
      },
      {
        name: "sticky",
        type: "boolean",
        default: "false",
        description: "Fixa o TOC ao rolar a página",
      },
    ],
  },
  {
    name: "word-counter",
    title: "Word Counter",
    group: "display",
    description: "Textarea with live word / char / sentence / read-time counters and limit bar.",
    filePath: "src/components/ui/cn/word-counter/WordCounter.tsx",
    props: [
      { name: "value", type: "string", description: "Valor controlado" },
      { name: "defaultValue", type: "string", description: "Valor padrão não-controlado" },
      { name: "onChange", type: "(value: string) => void", description: "Callback ao alterar o texto" },
      { name: "maxWords", type: "number", description: "Limite de palavras" },
      { name: "maxChars", type: "number", description: "Limite de caracteres" },
      { name: "rows", type: "number", default: "5", description: "Linhas visíveis do textarea" },
      { name: "placeholder", type: "string", description: "Placeholder do textarea" },
      { name: "label", type: "string", description: "Label do campo" },
      { name: "showSentences", type: "boolean", default: "true", description: "Exibir contagem de frases" },
      { name: "showReadTime", type: "boolean", default: "true", description: "Exibir tempo de leitura estimado" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "animated-list",
    title: "Animated List",
    group: "display",
    description: "Staggered entry animation for any list of children with direction control.",
    filePath: "src/components/ui/cn/animated-list/AnimatedList.tsx",
    props: [
      { name: "children", type: "React.ReactNode[]", required: true, description: "Itens da lista" },
      { name: "staggerMs", type: "number", default: "80", description: "Delay entre cada item (ms)" },
      { name: "animationMs", type: "number", default: "400", description: "Duração da animação de cada item (ms)" },
      {
        name: "direction",
        type: "'up' | 'down' | 'left' | 'right' | 'fade'",
        default: "'up'",
        description: "Direção da entrada",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro wrapper" },
    ],
  },
  {
    name: "button",
    title: "Button",
    group: "inputs",
    description:
      "Primitive button with 6 variants, 5 sizes, 7 intents, async loading, icon slots and magnetic/confetti/confirm/lift/reveal/radial-fill/shine modes.",
    filePath: "src/components/ui/cn/button/Button.tsx",
    peerDeps: ["@/lib/utils"],
    absorbs: ["magnetic-button", "confetti-button", "confirm-button"],
    keywords: [
      "magnetic button",
      "magnetic-button",
      "confetti button",
      "confetti-button",
      "confirm button",
      "confirm-button",
      "hold to confirm",
      "lift",
      "hover lift",
      "reveal",
      "radial fill",
      "radial-fill",
      "shine",
      "wow effect",
    ],
    variants: [
      {
        prop: "effect",
        value: "magnetic",
        label: "Magnetic",
        status: "stable",
        note: "Atração magnética do cursor — absorvido pelo Super (ex-MagneticButton).",
        aliases: ["magnetic button", "magnetic-button"],
      },
      {
        prop: "effect",
        value: "confetti",
        label: "Confetti",
        status: "stable",
        note: "Explosão de confete no clique — absorvido pelo Super (ex-ConfettiButton).",
        aliases: ["confetti button", "confetti-button"],
      },
      {
        prop: "effect",
        value: "lift",
        label: "Lift",
        status: "stable",
        note: "Sobe no hover (CSS puro, sem JS) — origem: button-09/10/11/12.tsx do shadcndashboard.",
        aliases: ["hover lift", "lift"],
      },
      {
        prop: "effect",
        value: "reveal",
        label: "Reveal",
        status: "stable",
        note: "iconRight nasce colapsado e expande no hover — origem: button-01/19.tsx do shadcndashboard.",
        aliases: ["reveal icon", "reveal"],
      },
      {
        prop: "effect",
        value: "radial-fill",
        label: "Radial fill",
        status: "stable",
        note: "Glow expande a partir da posição real do cursor (onMouseMove) — origem: button-16/17.tsx.",
        aliases: ["radial fill", "radial-fill", "cursor glow"],
      },
      {
        prop: "effect",
        value: "shine",
        label: "Shine",
        status: "stable",
        note: "Banda de luz varre o botão no hover, mesma técnica de TextShine (currentColor) — origem: button-02/03.tsx.",
        aliases: ["shine sweep", "shine"],
      },
      {
        prop: "confirm",
        value: "true",
        label: "Confirm",
        status: "stable",
        note: "Confirmação duplo-clique/segurar — absorvido pelo Super (ex-ConfirmButton).",
        aliases: ["confirm button", "confirm-button", "hold to confirm"],
      },
    ],
    props: [
      {
        name: "effect",
        type: "'none' | 'magnetic' | 'confetti' | 'lift' | 'reveal' | 'radial-fill' | 'shine'",
        default: "'none'",
        description:
          "Efeito físico/visual absorvido: 'magnetic' atrai o botão em direção ao cursor; 'confetti' dispara uma explosão de confete no clique; 'lift' sobe no hover (CSS puro); 'reveal' revela iconRight no hover; 'radial-fill' expande um glow a partir do cursor; 'shine' varre uma banda de luz no hover",
      },
      {
        name: "confirm",
        type: "'doubleclick' | 'hold'",
        default: "undefined",
        description: "Exige um gesto de confirmação antes de disparar onClick: duplo-clique ou pressionar-e-segurar",
      },
      {
        name: "magneticStrength",
        type: "number",
        default: "0.4",
        description: 'Intensidade da atração magnética (effect="magnetic")',
      },
      {
        name: "magneticRadius",
        type: "number",
        default: "80",
        description: 'Raio de ativação em px da atração magnética (effect="magnetic")',
      },
      {
        name: "particleCount",
        type: "number",
        default: "60",
        description: 'Número de partículas de confete (effect="confetti")',
      },
      {
        name: "spread",
        type: "number",
        default: "120",
        description: 'Dispersão do confete (effect="confetti")',
      },
      {
        name: "confirmLabel",
        type: "ReactNode",
        default: "'Click again to confirm'",
        description: 'Texto exibido enquanto aguarda o segundo clique (confirm="doubleclick")',
      },
      {
        name: "holdDuration",
        type: "number",
        default: "800",
        description: 'Duração do hold em ms até confirmar (confirm="hold")',
      },
      {
        name: "resetDelay",
        type: "number",
        default: "2000",
        description: 'Atraso em ms antes de resetar o estado de confirmação (confirm="doubleclick")',
      },
      {
        name: "variant",
        type: "'solid' | 'outline' | 'ghost' | 'soft' | 'dashed' | 'link'",
        default: "'solid'",
        description: "Estilo visual do botão",
      },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'info' | 'neutral'",
        default: "'primary'",
        description: "Intenção semântica da ação",
      },
      { name: "size", type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: "Tamanho do botão" },
      {
        name: "rounded",
        type: "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'",
        default: "undefined",
        description: "Override do border-radius (independente do size)",
      },
      {
        name: "loading",
        type: "boolean",
        default: "false",
        description: "Loading manual (não gerenciado automaticamente)",
      },
      {
        name: "status",
        type: "'idle' | 'loading' | 'success' | 'error'",
        default: "undefined",
        description: "Estado controlado externamente para feedback assíncrono",
      },
      { name: "successText", type: "string", default: "undefined", description: "Texto exibido no estado success" },
      { name: "errorText", type: "string", default: "undefined", description: "Texto exibido no estado error" },
      {
        name: "loadingText",
        type: "string",
        default: "undefined",
        description: 'Texto exibido no loading (quando loadingPosition="left")',
      },
      {
        name: "loadingPosition",
        type: "'replace' | 'left'",
        default: "'left'",
        description:
          "Posição do spinner: left mostra inline ao lado do texto, replace troca o conteúdo preservando a largura",
      },
      { name: "iconLeft", type: "ReactNode", default: "undefined", description: "Ícone exibido à esquerda do texto" },
      { name: "iconRight", type: "ReactNode", default: "undefined", description: "Ícone exibido à direita do texto" },
      {
        name: "iconOnly",
        type: "boolean",
        default: "false",
        description: "Botão quadrado sem texto (igual width/height)",
      },
      {
        name: "fullWidth",
        type: "boolean",
        default: "false",
        description: "Expande para 100% da largura do container",
      },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilita o botão" },
      {
        name: "as",
        type: "ElementType",
        default: "'button'",
        description: 'Elemento raiz polimórfico (ex: "a" para link button)',
      },
      {
        name: "onClick",
        type: "(e: MouseEvent) => void | Promise<void>",
        default: "undefined",
        description: "Handler de clique. Se retornar Promise, gerencia loading/success/error automaticamente",
      },
    ],
  },
  {
    name: "badge",
    title: "Badge",
    group: "inputs",
    description: "Inline label with 4 variants, 3 sizes, 7 intents, dot indicator and dismiss.",
    filePath: "src/components/ui/cn/badge/Badge.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    // NÃO absorve tag/status-badge/ping de fato — Badge.tsx não tem nenhum dispatch interno
    // pra esses 3 (nenhuma menção a "tag"/"status"/"ping" no arquivo). Os 3 são standalone,
    // cada um com sua própria escala de intent/size, zero import de Badge. O `absorbs`
    // antigo escondia os 3, reais e funcionais, da sidebar via getVisibleComponents().
    keywords: ["dot", "dismiss", "glow", "animated", "status", "pop-in"],
    props: [
      {
        name: "variant",
        type: "'solid' | 'outline' | 'soft' | 'ghost' | 'dot'",
        default: "'solid'",
        description: "Estilo visual do badge",
      },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'info' | 'neutral'",
        default: "'primary'",
        description: "Intenção semântica (define cor do badge)",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do badge",
      },
      {
        name: "rounded",
        type: "'none' | 'sm' | 'md' | 'lg' | 'full'",
        default: "undefined",
        description: "Override do border-radius",
      },
      {
        name: "dot",
        type: "boolean",
        default: "false",
        description: "Exibe um ponto indicador colorido à esquerda",
      },
      {
        name: "dismissible",
        type: "boolean",
        default: "false",
        description: "Adiciona botão × para remover o badge",
      },
      {
        name: "iconLeft",
        type: "ReactNode",
        default: "undefined",
        description: "Ícone exibido à esquerda do texto",
      },
      {
        name: "iconRight",
        type: "ReactNode",
        default: "undefined",
        description: "Ícone exibido à direita do texto",
      },
      {
        name: "onDismiss",
        type: "() => void",
        default: "undefined",
        description: "Callback chamado ao clicar no botão de dismiss",
      },
      {
        name: "animated",
        type: "boolean",
        default: "false",
        description:
          "Status assíncrono: glow ambiente pulsante + ícone com pop-in (spring) + rótulo revelado letra-por-letra (children precisa ser string pro stagger). Origem: badge-07/08/09.tsx do shadcndashboard.",
      },
    ],
  },
  {
    name: "input",
    title: "Input",
    group: "inputs",
    description:
      "Primitive text input with 3 variants, 3 sizes, status states, icons, prefix/suffix and number/currency/phone/floating-label modes.",
    filePath: "src/components/ui/cn/input/Input.tsx",
    peerDeps: ["@/lib/utils"],
    // NÃO absorve password-input/search-input de fato — Input.tsx tem só um equivalente
    // BÁSICO via composição de props genéricas (revealable dá toggle mostrar/ocultar,
    // type="search"+iconLeft+clearable dá ícone+botão de limpar), mas os standalone têm
    // funcionalidades reais e não-redundantes que o Super não replica: PasswordInput tem
    // medidor de força (showStrength, 4 barras); SearchInput tem loading (spinner),
    // shortcut (badge de atalho) e onSearch (callback no Enter). O `absorbs` antigo
    // escondia os 2 da sidebar via getVisibleComponents() mesmo com capacidade real
    // exclusiva. number-input/currency-input/phone-input/floating-label-input SÃO
    // absorção de verdade (wrappers genuínos, dispatch real via type/floatingLabel).
    absorbs: ["number-input", "currency-input", "phone-input", "floating-label-input"],
    keywords: [
      "number",
      "numero",
      "currency",
      "moeda",
      "phone",
      "telefone",
      "floating label",
      "number-input",
      "currency-input",
      "phone-input",
      "floating-label-input",
    ],
    variants: [
      {
        prop: "type",
        value: "number",
        label: "Number",
        status: "stable",
        note: "Variante number (stepper ±, precision, format) — absorvido pelo Super (ex-NumberInput).",
        aliases: ["number", "numero", "stepper", "number-input", "number input"],
      },
      {
        prop: "type",
        value: "currency",
        label: "Currency",
        status: "stable",
        note: "Variante currency (símbolo + locale) — absorvido pelo Super (ex-CurrencyInput).",
        aliases: ["currency", "moeda", "currency-input", "currency input"],
      },
      {
        prop: "type",
        value: "phone",
        label: "Phone",
        status: "stable",
        note: "Variante phone (seletor de país + máscara) — absorvido pelo Super (ex-PhoneInput).",
        aliases: ["phone", "telefone", "phone-input", "phone input"],
      },
      {
        prop: "floatingLabel",
        value: "true",
        label: "Floating label",
        status: "stable",
        note: "Label flutuante — absorvido pelo Super (ex-FloatingLabelInput).",
        aliases: ["floating label", "floating-label-input", "label flutuante"],
      },
    ],
    props: [
      {
        name: "type",
        type: "'number' | 'currency' | 'phone' | HTMLInputType",
        default: "'text'",
        description:
          "Discriminador de modo: 'number' (stepper ±), 'currency' (símbolo + locale), 'phone' (seletor de país + máscara) ou qualquer tipo HTML nativo (text, password, search…). Nos modos number/currency, value/onChange operam com number.",
      },
      {
        name: "floatingLabel",
        type: "boolean",
        default: "false",
        description: "Renderiza label flutuante que anima acima do campo no foco/preenchimento",
      },
      {
        name: "min",
        type: "number",
        default: "undefined",
        description: "type='number'|'currency': valor mínimo",
      },
      {
        name: "max",
        type: "number",
        default: "undefined",
        description: "type='number'|'currency': valor máximo",
      },
      {
        name: "step",
        type: "number",
        default: "1 (number) | 0.01 (currency)",
        description: "type='number'|'currency': incremento do passo",
      },
      {
        name: "precision",
        type: "number",
        default: "0",
        description: "type='number': casas decimais ao arredondar",
      },
      {
        name: "allowDecimal",
        type: "boolean",
        default: "false",
        description: "type='number': permite entrada decimal (inputMode)",
      },
      {
        name: "currency",
        type: "string",
        default: "'USD'",
        description: "type='currency': código ISO da moeda (ex: 'BRL')",
      },
      {
        name: "locale",
        type: "string",
        default: "'en-US'",
        description: "type='currency': locale usado na formatação",
      },
      {
        name: "defaultCountry",
        type: "string",
        default: "'BR'",
        description: "type='phone': país inicial do seletor de DDI",
      },
      {
        name: "variant",
        type: "'outline' | 'filled' | 'flushed' | 'ghost'",
        default: "'outline'",
        description: "Estilo visual do input",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do input",
      },
      {
        name: "status",
        type: "'default' | 'error' | 'success' | 'warning'",
        default: "'default'",
        description: "Estado visual de validação",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Label acima do input",
      },
      {
        name: "hint",
        type: "string",
        default: "undefined",
        description: "Texto de apoio abaixo do input",
      },
      {
        name: "error",
        type: "string",
        default: "undefined",
        description: "Mensagem de erro (força status=error)",
      },
      {
        name: "successText",
        type: "string",
        default: "undefined",
        description: "Mensagem exibida no estado success",
      },
      {
        name: "warningText",
        type: "string",
        default: "undefined",
        description: "Mensagem exibida no estado warning",
      },
      {
        name: "iconLeft",
        type: "ReactNode",
        default: "undefined",
        description: "Ícone exibido à esquerda",
      },
      {
        name: "iconRight",
        type: "ReactNode",
        default: "undefined",
        description: "Ícone exibido à direita",
      },
      {
        name: "prefix",
        type: "string",
        default: "undefined",
        description: "Texto prefixo (ex: '$')",
      },
      {
        name: "suffix",
        type: "string",
        default: "undefined",
        description: "Texto sufixo (ex: 'kg')",
      },
      {
        name: "fullWidth",
        type: "boolean",
        default: "false",
        description: "Expande para 100% da largura do container",
      },
      {
        name: "clearable",
        type: "boolean",
        default: "false",
        description: "Exibe botão × para limpar o valor",
      },
      {
        name: "onClear",
        type: "() => void",
        default: "undefined",
        description: "Callback chamado ao limpar o input",
      },
      {
        name: "revealable",
        type: "boolean",
        default: "false",
        description: "Para type=password: toggle show/hide",
      },
    ],
  },
  {
    name: "label",
    title: "Label",
    group: "inputs",
    description: "Accessible form label with required/optional markers, hint text and size variants.",
    filePath: "src/components/ui/cn/label/Label.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do label",
      },
      {
        name: "required",
        type: "boolean",
        default: "false",
        description: "Exibe marcador * de campo obrigatório",
      },
      {
        name: "optional",
        type: "boolean",
        default: "false",
        description: "Exibe marcador (opcional)",
      },
      {
        name: "hint",
        type: "string",
        default: "undefined",
        description: "Texto de apoio exibido abaixo do label",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Aplica estilo desabilitado ao label",
      },
      {
        name: "htmlFor",
        type: "string",
        default: "undefined",
        description: "Associa o label a um input pelo id",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
    ],
  },
  {
    name: "native-select",
    title: "Native Select",
    group: "inputs",
    description: "Styled wrapper around the native <select> — better mobile picker and zero JS listbox overhead.",
    filePath: "src/components/ui/cn/native-select/NativeSelect.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["select nativo", "native select", "html select", "mobile picker", "optgroup"],
    props: [
      {
        name: "options",
        type: "(NativeSelectOptionData | NativeSelectGroupData)[]",
        default: "undefined",
        description: "Lista declarativa de opções/grupos — alternativa a compor via children",
      },
      {
        name: "children",
        type: "React.ReactNode",
        default: "undefined",
        description:
          "Composição crua via <NativeSelectOption>/<NativeSelectOptGroup> (usar quando não passar `options`)",
      },
      {
        name: "value",
        type: "string",
        default: "undefined",
        description: "Valor selecionado (controlled)",
      },
      {
        name: "defaultValue",
        type: "string",
        default: "undefined",
        description: "Valor inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        default: "undefined",
        description: "Callback quando a seleção muda",
      },
      {
        name: "placeholder",
        type: "string",
        default: "undefined",
        description: "Opção desabilitada/oculta exibida quando nada foi escolhido",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do controle",
      },
      {
        name: "variant",
        type: "'outline' | 'filled' | 'ghost'",
        default: "'outline'",
        description: "Estilo visual — mesmo vocabulário do Select",
      },
      {
        name: "state",
        type: "'default' | 'error' | 'success' | 'warning'",
        default: "'default'",
        description: "Feedback visual de validação (cor da borda)",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita interação",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "select",
    title: "Select",
    group: "inputs",
    description: "Custom dropdown with option groups, search, clearable, state variants and multi/rich/combobox modes.",
    filePath: "src/components/ui/cn/select/Select.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    absorbs: ["multi-select", "rich-select", "combobox"],
    keywords: [
      "multiselect",
      "multi select",
      "multi-select",
      "rich select",
      "rich-select",
      "combobox",
      "tags",
      "chips",
      "multiplo",
      "dropdown",
    ],
    variants: [
      {
        prop: "mode",
        value: "multi",
        label: "Multi-select",
        status: "stable",
        note: "Seleção múltipla com chips — absorvido pelo Super (ex-MultiSelect).",
        aliases: ["multiselect", "multi select", "multi-select", "tags", "chips"],
      },
      {
        prop: "mode",
        value: "rich",
        label: "Rich-select",
        status: "stable",
        note: "Opções com ícone/descrição/badge — absorvido pelo Super (ex-RichSelect).",
        aliases: ["rich select", "rich-select", "icon select", "descrição"],
      },
      {
        prop: "mode",
        value: "combobox",
        label: "Combobox",
        status: "stable",
        note: "Combobox multi com navegação por teclado — absorvido pelo Super (ex-Combobox).",
        aliases: ["combobox", "combo box", "autocomplete tags"],
      },
    ],
    props: [
      {
        name: "mode",
        type: "'single' | 'multi' | 'rich' | 'combobox'",
        default: "'single'",
        description:
          "Família de renderização: single (dropdown padrão), multi (chips), rich (ícone/descrição/badge) ou combobox (multi + navegação por teclado). Nos modos multi/combobox value/onChange operam com arrays.",
      },
      {
        name: "maxSelected",
        type: "number",
        default: "undefined",
        description: "Limite de itens selecionáveis (modos 'multi' e 'combobox')",
      },
      {
        name: "successText",
        type: "string",
        default: "undefined",
        description: "Mensagem exibida no estado success",
      },
      {
        name: "warningText",
        type: "string",
        default: "undefined",
        description: "Mensagem exibida no estado warning",
      },
      {
        name: "options",
        type: "SelectItem[]",
        default: "[]",
        description: "Lista de opções ou grupos (SelectOption | SelectGroup)",
      },
      {
        name: "value",
        type: "string",
        default: "undefined",
        description: "Valor selecionado (controlled)",
      },
      {
        name: "defaultValue",
        type: "string",
        default: "undefined",
        description: "Valor inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: string, option?: SelectOption) => void",
        default: "undefined",
        description: "Callback quando o valor muda",
      },
      {
        name: "placeholder",
        type: "string",
        default: "undefined",
        description: "Texto quando nenhuma opção está selecionada",
      },
      {
        name: "variant",
        type: "'outline' | 'filled' | 'ghost'",
        default: "'outline'",
        description: "Estilo visual do select",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do select",
      },
      {
        name: "state",
        type: "'default' | 'error' | 'success' | 'warning'",
        default: "'default'",
        description: "Estado visual de validação",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o select",
      },
      {
        name: "clearable",
        type: "boolean",
        default: "false",
        description: "Exibe botão × para limpar a seleção",
      },
      {
        name: "searchable",
        type: "boolean",
        default: "false",
        description: "Habilita filtro de busca no dropdown",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Label acima do select",
      },
      {
        name: "helperText",
        type: "string",
        default: "undefined",
        description: "Texto de apoio abaixo do select",
      },
      {
        name: "errorText",
        type: "string",
        default: "undefined",
        description: "Mensagem de erro",
      },
      {
        name: "iconLeft",
        type: "ReactNode",
        default: "undefined",
        description: "Ícone à esquerda do trigger",
      },
    ],
  },
  {
    name: "textarea",
    title: "Textarea",
    group: "inputs",
    description: "Multi-line text input with auto-resize, count, 4 variants and validation states.",
    filePath: "src/components/ui/cn/textarea/Textarea.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "variant",
        type: "'outline' | 'filled' | 'ghost'",
        default: "'outline'",
        description: "Estilo visual do textarea",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do textarea",
      },
      {
        name: "state",
        type: "'default' | 'error' | 'success' | 'warning'",
        default: "'default'",
        description: "Estado visual de validação",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Label acima do textarea",
      },
      {
        name: "helperText",
        type: "string",
        default: "undefined",
        description: "Texto de apoio abaixo do textarea",
      },
      {
        name: "errorText",
        type: "string",
        default: "undefined",
        description: "Mensagem de erro (força state='error')",
      },
      {
        name: "successText",
        type: "string",
        default: "undefined",
        description: "Mensagem de sucesso (força state='success')",
      },
      {
        name: "warningText",
        type: "string",
        default: "undefined",
        description: "Mensagem de aviso (força state='warning')",
      },
      {
        name: "showCount",
        type: "boolean",
        default: "false",
        description: "Exibe contador de caracteres (requer maxLength)",
      },
      {
        name: "autoResize",
        type: "boolean",
        default: "false",
        description: "Cresce automaticamente conforme o conteúdo",
      },
      {
        name: "maxRows",
        type: "number",
        default: "undefined",
        description: "Limite máximo de linhas no auto-resize",
      },
      {
        name: "resize",
        type: "'none' | 'vertical' | 'horizontal' | 'both'",
        default: "'vertical'",
        description: "Controla qual direção pode ser redimensionada",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
    ],
  },
  {
    name: "checkbox",
    title: "Checkbox",
    group: "inputs",
    description: "Checkbox with indeterminate state, intent colors, label and description.",
    filePath: "src/components/ui/cn/checkbox/Checkbox.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "checked",
        type: "boolean",
        default: "undefined",
        description: "Estado marcado (controlled)",
      },
      {
        name: "defaultChecked",
        type: "boolean",
        default: "false",
        description: "Estado inicial (uncontrolled)",
      },
      {
        name: "indeterminate",
        type: "boolean",
        default: "false",
        description: "Estado intermediário (traço em vez de check)",
      },
      {
        name: "onChange",
        type: "(checked: boolean) => void",
        default: "undefined",
        description: "Callback quando o estado muda",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Texto ao lado do checkbox",
      },
      {
        name: "description",
        type: "string",
        default: "undefined",
        description: "Texto de apoio abaixo do label",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do checkbox",
      },
      {
        name: "variant",
        type: "'square' | 'rounded' | 'circle'",
        default: "'rounded'",
        description: "Forma do checkbox",
      },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'success' | 'destructive' | 'warning' | 'info'",
        default: "'primary'",
        description: "Cor quando marcado",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o checkbox",
      },
    ],
  },
  {
    name: "radio",
    title: "Radio",
    group: "inputs",
    description: "Radio button with RadioGroup helper, single-select option sets and a card variant.",
    filePath: "src/components/ui/cn/radio/Radio.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["card", "plan", "pricing radio"],
    variants: [
      {
        prop: "variant",
        value: "card",
        label: "Card",
        status: "stable",
        note: "Ícone+título+descrição+preço, card inteiro clicável — origem: radio-group-03/04/06.tsx do shadcndashboard. Overlap conceitual aceito com pricing-card/price-table (seleção de formulário vs. apresentação de planos).",
        aliases: ["radio card", "plan selector", "pricing radio"],
      },
    ],
    props: [
      {
        name: "variant",
        type: "'default' | 'card'",
        default: "'default'",
        description: "'card' renderiza ícone/descrição/preço num card inteiro clicável",
      },
      {
        name: "icon",
        type: "ReactNode",
        default: "undefined",
        description: "variant='card': ícone exibido acima do label",
      },
      {
        name: "description",
        type: "string",
        default: "undefined",
        description:
          "variant='card': descrição mais longa abaixo do label (helperText ainda funciona como legenda curta)",
      },
      {
        name: "price",
        type: "string",
        default: "undefined",
        description: "variant='card': preço/valor alinhado à direita do label",
      },
      {
        name: "value",
        type: "string",
        default: "''",
        description: "Valor desta opção de radio",
      },
      {
        name: "checked",
        type: "boolean",
        default: "undefined",
        description: "Estado marcado (controlled)",
      },
      {
        name: "defaultChecked",
        type: "boolean",
        default: "undefined",
        description: "Estado inicial marcado (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        default: "undefined",
        description: "Callback quando selecionado",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Texto ao lado do radio",
      },
      {
        name: "helperText",
        type: "string",
        default: "undefined",
        description: "Texto de apoio abaixo do label",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do radio",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o radio",
      },
      {
        name: "name",
        type: "string",
        default: "undefined",
        description: "Nome do grupo (atributo HTML)",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "switch",
    title: "Switch",
    group: "inputs",
    description: "Toggle switch with label, description, intents and label position control.",
    filePath: "src/components/ui/cn/switch/Switch.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "checked",
        type: "boolean",
        default: "undefined",
        description: "Estado ligado/desligado (controlled)",
      },
      {
        name: "defaultChecked",
        type: "boolean",
        default: "false",
        description: "Estado inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(checked: boolean) => void",
        default: "undefined",
        description: "Callback quando o estado muda",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Texto ao lado do switch",
      },
      {
        name: "description",
        type: "string",
        default: "undefined",
        description: "Texto de apoio abaixo do label",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do switch",
      },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'success' | 'destructive' | 'warning' | 'info'",
        default: "'primary'",
        description: "Cor quando ligado",
      },
      {
        name: "labelPosition",
        type: "'left' | 'right'",
        default: "'right'",
        description: "Posição do label em relação ao switch",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o switch",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "autocomplete",
    title: "Autocomplete",
    group: "inputs",
    description: "Text input with dropdown suggestions, keyboard navigation, sizes and async support.",
    filePath: "src/components/ui/cn/autocomplete/Autocomplete.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    props: [
      {
        name: "options",
        type: "AutocompleteOption[]",
        required: true,
        description: "Lista de sugestões: { value, label, description?, icon?, disabled? }",
      },
      {
        name: "value",
        type: "string",
        default: "undefined",
        description: "Valor selecionado (controlled)",
      },
      {
        name: "defaultValue",
        type: "string",
        default: "undefined",
        description: "Valor inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        default: "undefined",
        description: "Callback quando uma opção é selecionada",
      },
      {
        name: "onInputChange",
        type: "(input: string) => void",
        default: "undefined",
        description: "Callback quando o texto do input muda (para filtro assíncrono)",
      },
      {
        name: "placeholder",
        type: "string",
        default: "undefined",
        description: "Texto placeholder",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Label acima do campo",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o campo",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do input",
      },
      {
        name: "maxResults",
        type: "number",
        default: "undefined",
        description: "Limita o número de sugestões exibidas",
      },
      {
        name: "emptyMessage",
        type: "string",
        default: "undefined",
        description: "Mensagem quando não há resultados",
      },
    ],
  },
  {
    name: "color-picker",
    title: "Color Picker",
    group: "inputs",
    description: "Swatch grid with hex input and native color picker integration.",
    filePath: "src/components/ui/cn/color-picker/ColorPicker.tsx",
    props: [
      { name: "value", type: "string", description: "Cor selecionada (controlado)" },
      { name: "defaultValue", type: "string", description: "Cor inicial (não-controlado)" },
      { name: "onChange", type: "(color: string) => void", description: "Callback ao selecionar cor" },
      { name: "swatches", type: "string[]", description: "Array de cores pré-definidas" },
      { name: "showInput", type: "boolean", default: "true", description: "Exibir campo de texto hex" },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilitar interações" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "combobox",
    title: "Combobox",
    group: "inputs",
    description:
      "Multi-select combobox with tag chips, keyboard navigation, max selection, states, option groups and per-option icons.",
    filePath: "src/components/ui/cn/combobox/Combobox.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["group", "grupos", "icon", "ícone", "avatar", "bandeira"],
    variants: [
      {
        prop: "options[].group",
        value: "string",
        label: "Grupos",
        status: "stable",
        note: "Agrupa opções sob cabeçalho — paridade com os modos single/rich do Select. Origem: aprovado em docs/component-import/variant-intake/DECISIONS.md #6.",
      },
      {
        prop: "options[].icon",
        value: "ReactNode",
        label: "Ícone por opção",
        status: "stable",
        note: "Slot de ícone/avatar/bandeira antes do label, renderizado na tag selecionada e na lista — paridade com single/rich. Origem: DECISIONS.md #6.",
      },
    ],
    props: [
      {
        name: "options",
        type: "ComboboxOption[]",
        required: true,
        description: "Lista de opções: { value, label, disabled?, icon?, group? }",
      },
      {
        name: "value",
        type: "string[]",
        default: "undefined",
        description: "Valores selecionados (controlled)",
      },
      {
        name: "defaultValue",
        type: "string[]",
        default: "[]",
        description: "Valores iniciais (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(values: string[], options: ComboboxOption[]) => void",
        default: "undefined",
        description: "Callback quando a seleção muda",
      },
      {
        name: "placeholder",
        type: "string",
        default: "'Select…'",
        description: "Texto placeholder quando vazio",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Label acima do campo",
      },
      {
        name: "helperText",
        type: "string",
        default: "undefined",
        description: "Texto de ajuda abaixo do campo",
      },
      {
        name: "errorText",
        type: "string",
        default: "undefined",
        description: "Texto de erro (substitui helperText)",
      },
      {
        name: "state",
        type: "'default' | 'error' | 'success'",
        default: "'default'",
        description: "Estado visual do campo",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o campo",
      },
      {
        name: "maxSelected",
        type: "number",
        default: "undefined",
        description: "Limite máximo de seleções",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
    ],
  },
  {
    name: "date-picker",
    title: "Date Picker",
    group: "inputs",
    description:
      "Calendar date picker with month/year nav, time support, min/max, clearable and range/time/inline-calendar modes.",
    filePath: "src/components/ui/cn/date-picker/DatePicker.tsx",
    peerDeps: ["@/lib/utils"],
    absorbs: ["date-range-picker", "time-picker", "calendar"],
    keywords: [
      "date range",
      "date-range-picker",
      "range",
      "time picker",
      "time-picker",
      "calendar",
      "calendário",
      "intervalo de datas",
    ],
    variants: [
      {
        prop: "range",
        value: "true",
        label: "Date range",
        status: "stable",
        note: "Seleção de intervalo (dois calendários) — absorvido pelo Super (ex-DateRangePicker).",
        aliases: ["date range", "date-range-picker", "intervalo de datas"],
      },
      {
        prop: "showTime",
        value: "true",
        label: "Time picker",
        status: "stable",
        note: "Seleção de hora — absorvido pelo Super (ex-TimePicker).",
        aliases: ["time picker", "time-picker", "hora"],
      },
      {
        prop: "mode",
        value: "inline",
        label: "Calendar",
        status: "stable",
        note: "Grade de calendário inline — absorvido pelo Super (ex-Calendar).",
        aliases: ["calendar", "calendário"],
      },
    ],
    props: [
      {
        name: "range",
        type: "boolean",
        default: "false",
        description:
          "Ativa o seletor de intervalo com dois calendários (value = { start, end }; absorve DateRangePicker)",
      },
      {
        name: "showTime",
        type: "boolean",
        default: "false",
        description: "Adiciona seleção de hora/minuto ao calendário (modo single)",
      },
      {
        name: "mode",
        type: "'input' | 'inline'",
        default: "'input'",
        description:
          "'input' (campo com popover, padrão) ou 'inline' (grade de calendário sempre aberta; absorve Calendar)",
      },
      {
        name: "events",
        type: "CalendarEvent[]",
        default: "[]",
        description: "Eventos { id, date, title, color? } marcados no modo 'inline'",
      },
      {
        name: "value",
        type: "Date | null",
        default: "undefined",
        description: "Data selecionada (controlled). Com range=true, vira { start, end }",
      },
      {
        name: "defaultValue",
        type: "Date | null",
        default: "null",
        description: "Data inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(date: Date | null) => void",
        default: "undefined",
        description: "Callback quando a data muda",
      },
      {
        name: "placeholder",
        type: "string",
        default: "'Select date…'",
        description: "Texto placeholder",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Label acima do campo",
      },
      {
        name: "helperText",
        type: "string",
        default: "undefined",
        description: "Texto de ajuda abaixo do campo",
      },
      {
        name: "errorText",
        type: "string",
        default: "undefined",
        description: "Texto de erro",
      },
      {
        name: "state",
        type: "'default' | 'error'",
        default: "'default'",
        description: "Estado visual do campo",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o campo",
      },
      {
        name: "clearable",
        type: "boolean",
        default: "true",
        description: "Exibe botão para limpar a data",
      },
      {
        name: "minDate",
        type: "Date",
        default: "undefined",
        description: "Data mínima selecionável",
      },
      {
        name: "maxDate",
        type: "Date",
        default: "undefined",
        description: "Data máxima selecionável",
      },
      {
        name: "locale",
        type: "string",
        default: "'en-US'",
        description: "Locale para formatação da data exibida",
      },
    ],
  },
  {
    name: "date-range-picker",
    title: "Date Range Picker",
    group: "inputs",
    description: "Two-calendar date range picker with start/end selection and keyboard navigation.",
    filePath: "src/components/ui/cn/date-range-picker/DateRangePicker.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "value",
        type: "DateRange",
        default: "undefined",
        description: "Intervalo selecionado (controlled): { start: Date | null, end: Date | null }",
      },
      {
        name: "defaultValue",
        type: "DateRange",
        default: "undefined",
        description: "Intervalo inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(range: DateRange) => void",
        default: "undefined",
        description: "Callback quando o intervalo muda",
      },
      {
        name: "placeholder",
        type: "string",
        default: "undefined",
        description: "Texto placeholder",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o campo",
      },
    ],
  },
  {
    name: "file-upload",
    title: "File Upload",
    group: "inputs",
    description:
      "Drag-and-drop or button file upload with animated preview list, size limit, multi-file and accept types.",
    filePath: "src/components/ui/cn/file-upload/FileUpload.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    props: [
      {
        name: "accept",
        type: "string",
        default: "undefined",
        description: "Tipos de arquivo aceitos (ex: 'image/*,.pdf')",
      },
      {
        name: "multiple",
        type: "boolean",
        default: "false",
        description: "Permite seleção de múltiplos arquivos",
      },
      {
        name: "maxSize",
        type: "number",
        default: "undefined",
        description: "Tamanho máximo em bytes por arquivo",
      },
      {
        name: "maxFiles",
        type: "number",
        default: "undefined",
        description: "Número máximo de arquivos",
      },
      {
        name: "onFiles",
        type: "(files: File[]) => void",
        default: "undefined",
        description: "Callback com a lista de arquivos selecionados",
      },
      {
        name: "variant",
        type: "'dropzone' | 'button'",
        default: "'dropzone'",
        description: "Estilo visual: área de drop ou botão simples",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do componente",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Texto principal na dropzone",
      },
      {
        name: "hint",
        type: "string",
        default: "undefined",
        description: "Texto secundário de instrução",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o upload",
      },
    ],
  },
  {
    name: "filter-bar",
    title: "Filter Bar",
    group: "inputs",
    description: "Horizontal pill filter bar with single/multi select, counts and clear button.",
    filePath: "src/components/ui/cn/filter-bar/FilterBar.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "options",
        type: "FilterBarOption[]",
        required: true,
        description: "Lista de filtros: { value, label, count? }",
      },
      {
        name: "value",
        type: "string[]",
        default: "undefined",
        description: "Filtros ativos (controlled)",
      },
      {
        name: "defaultValue",
        type: "string[]",
        default: "[]",
        description: "Filtros iniciais (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(values: string[]) => void",
        default: "undefined",
        description: "Callback quando a seleção muda",
      },
      {
        name: "multiSelect",
        type: "boolean",
        default: "true",
        description: "Permite múltiplos filtros ativos ao mesmo tempo",
      },
      {
        name: "clearable",
        type: "boolean",
        default: "true",
        description: "Exibe botão para limpar todos os filtros",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "multi-select",
    title: "Multi Select",
    group: "inputs",
    description: "Searchable multi-select with tag chips, keyboard nav, max selection and clear button.",
    filePath: "src/components/ui/cn/multi-select/MultiSelect.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "options",
        type: "MultiSelectOption[]",
        required: true,
        description: "Lista de opções: { value, label, disabled? }",
      },
      {
        name: "value",
        type: "string[]",
        default: "undefined",
        description: "Valores selecionados (controlled)",
      },
      {
        name: "defaultValue",
        type: "string[]",
        default: "[]",
        description: "Valores iniciais (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: string[]) => void",
        default: "undefined",
        description: "Callback quando a seleção muda",
      },
      {
        name: "placeholder",
        type: "string",
        default: "'Select options…'",
        description: "Texto placeholder",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do input",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o campo",
      },
      {
        name: "maxSelected",
        type: "number",
        default: "undefined",
        description: "Limite máximo de seleções",
      },
      {
        name: "searchable",
        type: "boolean",
        default: "true",
        description: "Habilita filtro por texto",
      },
      {
        name: "clearable",
        type: "boolean",
        default: "true",
        description: "Exibe botão para limpar toda a seleção",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "rich-select",
    title: "Rich Select",
    group: "inputs",
    description: "Enhanced select with icons, descriptions, badges, group headers and optional search.",
    filePath: "src/components/ui/cn/rich-select/RichSelect.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "options",
        type: "RichSelectOption[]",
        required: true,
        description: "Opções com metadados: { value, label, description?, icon?, badge?, group? }",
      },
      {
        name: "value",
        type: "string",
        default: "undefined",
        description: "Valor selecionado (controlled)",
      },
      {
        name: "defaultValue",
        type: "string",
        default: "''",
        description: "Valor inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        default: "undefined",
        description: "Callback quando a seleção muda",
      },
      {
        name: "placeholder",
        type: "string",
        default: "'Selecionar…'",
        description: "Texto placeholder",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Label acima do campo",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o campo",
      },
      {
        name: "searchable",
        type: "boolean",
        default: "false",
        description: "Habilita filtro por texto no dropdown",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do campo",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "survey-form",
    title: "Survey Form",
    group: "inputs",
    description:
      "Dynamic survey with text, textarea, radio, checkbox, scale and rating question types — all-at-once or one-at-a-time.",
    filePath: "src/components/ui/cn/survey-form/SurveyForm.tsx",
    peerDeps: ["@/lib/utils", "@/components/ui/cn/button", "@/components/ui/cn/progress"],
    keywords: ["questionnaire", "wizard de perguntas", "1 pergunta por vez", "one at a time", "survey"],
    variants: [
      {
        prop: "layout",
        value: "single",
        label: "Single question (Questionnaire)",
        status: "stable",
        note: "1 pergunta por vez com progresso e navegação — absorve o padrão do Questionnaire do shadcn/ui.",
        aliases: ["questionnaire", "wizard", "one at a time", "1 por vez"],
      },
    ],
    props: [
      {
        name: "questions",
        type: "SurveyQuestion[]",
        required: true,
        description: "Lista de perguntas: { id, label, type, required?, options?, placeholder? }",
      },
      {
        name: "title",
        type: "string",
        default: "undefined",
        description: "Título da pesquisa",
      },
      {
        name: "description",
        type: "string",
        default: "undefined",
        description: "Descrição/instrução da pesquisa",
      },
      {
        name: "layout",
        type: "'all' | 'single'",
        default: "'all'",
        description:
          "'all': todas as perguntas na mesma página (original). 'single': 1 pergunta por vez, com barra de progresso e Anterior/Próxima — padrão Questionnaire",
      },
      {
        name: "allowSkip",
        type: "boolean",
        default: "false",
        description: "Só em layout='single': mostra botão 'Pular' na pergunta atual quando ela não é obrigatória",
      },
      {
        name: "onSubmit",
        type: "(answers: Record<string, unknown>) => void",
        default: "undefined",
        description: "Callback com as respostas ao enviar",
      },
      {
        name: "submitLabel",
        type: "string",
        default: "'Enviar respostas'",
        description: "Texto do botão de envio",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro form raiz",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro form raiz",
      },
    ],
  },
  {
    name: "animated-number",
    title: "Animated Number",
    group: "display",
    description: "Number counter with smooth easing animation on value change.",
    filePath: "src/components/ui/cn/animated-number/AnimatedNumber.tsx",
    props: [
      { name: "value", type: "number", required: true, description: "Valor numérico a exibir" },
      { name: "duration", type: "number", default: "800", description: "Duração da animação (ms)" },
      { name: "format", type: "(value: number) => string", description: "Formatador do valor exibido" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "card-stack",
    title: "Card Stack",
    group: "display",
    description: "Stacked card carousel with depth, scale and auto-play support.",
    filePath: "src/components/ui/cn/card-stack/CardStack.tsx",
    props: [
      { name: "cards", type: "CardStackItem[]", required: true, description: "Array de { id, content } para empilhar" },
      { name: "offset", type: "number", default: "10", description: "Deslocamento vertical entre os cards (px)" },
      { name: "scaleFactor", type: "number", default: "0.06", description: "Redução de escala por camada" },
      { name: "autoPlay", type: "boolean", default: "false", description: "Rotacionar automaticamente" },
      { name: "interval", type: "number", default: "3000", description: "Intervalo de rotação (ms)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "carousel",
    title: "Carousel",
    group: "display",
    description: "Horizontal/vertical image or card carousel with dots and auto-play.",
    filePath: "src/components/ui/cn/carousel/Carousel.tsx",
    props: [
      { name: "items", type: "CarouselItem[]", required: true, description: "Array de { id, content }" },
      { name: "autoPlay", type: "boolean", default: "false", description: "Rotação automática" },
      { name: "autoPlayInterval", type: "number", default: "3000", description: "Intervalo de rotação (ms)" },
      { name: "loop", type: "boolean", default: "true", description: "Volta ao primeiro após o último" },
      { name: "showDots", type: "boolean", default: "true", description: "Exibir indicadores de página" },
      { name: "showArrows", type: "boolean", default: "true", description: "Exibir botões de navegação" },
      {
        name: "orientation",
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        description:
          "Orientação do carrossel — vertical exige altura explícita no próprio componente via className/style",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "event-calendar",
    title: "Event Calendar",
    group: "display",
    description: "Monthly calendar grid with color-coded event chips and day click handler.",
    filePath: "src/components/ui/cn/event-calendar/EventCalendar.tsx",
    props: [
      { name: "events", type: "CalendarEvent[]", description: "Array de eventos a exibir" },
      { name: "defaultMonth", type: "string", description: "Mês inicial (YYYY-MM)" },
      { name: "onEventClick", type: "(event: CalendarEvent) => void", description: "Callback ao clicar em evento" },
      { name: "onDayClick", type: "(date: string) => void", description: "Callback ao clicar em dia" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "image-viewer",
    title: "Image Viewer",
    group: "display",
    description: "Thumbnail grid with full-screen lightbox, arrow navigation and captions.",
    filePath: "src/components/ui/cn/image-viewer/ImageViewer.tsx",
    props: [
      { name: "images", type: "ImageViewerImage[]", required: true, description: "Array de { src, alt, caption }" },
      { name: "defaultIndex", type: "number", default: "0", description: "Índice inicial exibido" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro grid de thumbnails" },
    ],
  },
  {
    name: "markdown-renderer",
    title: "Markdown Renderer",
    group: "display",
    description: "Renders Markdown to styled HTML with code blocks, blockquotes and tables.",
    filePath: "src/components/ui/cn/markdown-renderer/MarkdownRenderer.tsx",
    props: [
      { name: "content", type: "string", required: true, description: "Texto em Markdown" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "multi-accordion",
    title: "Multi Accordion",
    group: "display",
    description: "Accordion allowing multiple panels open simultaneously with intent variants.",
    filePath: "src/components/ui/cn/multi-accordion/MultiAccordion.tsx",
    props: [
      {
        name: "items",
        type: "MultiAccordionItem[]",
        required: true,
        description: "Array de painéis { id, title, content, disabled?, intent? }",
      },
      {
        name: "type",
        type: "'single' | 'multiple'",
        default: "'multiple'",
        description: "Quantos painéis podem estar abertos",
      },
      { name: "value", type: "string[]", description: "IDs dos painéis abertos (controlado)" },
      { name: "defaultValue", type: "string[]", description: "IDs abertos por padrão" },
      { name: "onChange", type: "(value: string[]) => void", description: "Callback ao abrir/fechar" },
      { name: "variant", type: "'default' | 'bordered' | 'flush'", default: "'default'", description: "Estilo visual" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "scroll-timeline",
    title: "Scroll Timeline",
    group: "display",
    description: "Vertical or horizontal timeline with alternating content layout.",
    filePath: "src/components/ui/cn/scroll-timeline/ScrollTimeline.tsx",
    props: [
      { name: "events", type: "ScrollTimelineEvent[]", required: true, description: "Array de eventos da timeline" },
      {
        name: "orientation",
        type: "'left' | 'right' | 'alternating'",
        default: "'alternating'",
        description: "Posicionamento do conteúdo",
      },
      { name: "lineColor", type: "string", description: "Cor da linha da timeline" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "flip-card",
    title: "Flip Card",
    group: "display",
    description: "3D flip card with hover or click trigger and horizontal/vertical axis.",
    filePath: "src/components/ui/cn/flip-card/FlipCard.tsx",
    props: [
      { name: "front", type: "ReactNode", required: true, description: "Conteúdo da face frontal" },
      { name: "back", type: "ReactNode", required: true, description: "Conteúdo da face traseira" },
      { name: "width", type: "number | string", default: "280", description: "Largura do card" },
      { name: "height", type: "number | string", default: "180", description: "Altura do card" },
      { name: "direction", type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "Eixo de rotação" },
      { name: "trigger", type: "'hover' | 'click'", default: "'hover'", description: "Evento que dispara o flip" },
      { name: "defaultFlipped", type: "boolean", default: "false", description: "Estado inicial" },
      { name: "flipped", type: "boolean", description: "Controlado externamente" },
      { name: "onFlip", type: "(flipped: boolean) => void", description: "Callback ao virar" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "glow-card",
    title: "Glow Card",
    group: "display",
    description: "Card with mouse-tracked radial glow effect via CSS custom properties.",
    filePath: "src/components/ui/cn/glow-card/GlowCard.tsx",
    props: [
      { name: "children", type: "ReactNode", required: true, description: "Conteúdo interno do card" },
      { name: "glowColor", type: "string", default: "'var(--ks-primary)'", description: "Cor do glow radial" },
      { name: "glowSize", type: "number", default: "400", description: "Tamanho do glow em px" },
      { name: "glowOpacity", type: "number", default: "0.14", description: "Opacidade do glow (0-1)" },
      { name: "radius", type: "number", default: "16", description: "Border-radius do card" },
      { name: "padding", type: "number | string", default: "20", description: "Padding interno" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "marquee-text",
    title: "Marquee Text",
    group: "display",
    description: "Infinite scrolling marquee ticker with speed, size and repeat controls.",
    filePath: "src/components/ui/cn/marquee-text/MarqueeText.tsx",
    props: [
      { name: "text", type: "string", required: true, description: "Texto a ser exibido em loop" },
      { name: "speed", type: "number", default: "30", description: "Velocidade de rolagem (maior = mais rápido)" },
      { name: "size", type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: "Tamanho do texto" },
      { name: "repeat", type: "number", default: "8", description: "Repetições do texto na faixa" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "image-compare",
    title: "Image Compare",
    group: "display",
    description: "Before/after image slider with draggable divider and label overlays.",
    filePath: "src/components/ui/cn/image-compare/ImageCompare.tsx",
    props: [
      { name: "before", type: "string", required: true, description: "URL da imagem 'antes'" },
      { name: "after", type: "string", required: true, description: "URL da imagem 'depois'" },
      { name: "beforeLabel", type: "string", default: "'Before'", description: "Label da imagem de antes" },
      { name: "afterLabel", type: "string", default: "'After'", description: "Label da imagem de depois" },
      {
        name: "direction",
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        description: "Orientação do divisor",
      },
      { name: "initialPosition", type: "number", default: "50", description: "Posição inicial do divisor (%)" },
      { name: "width", type: "number | string", default: "'100%'", description: "Largura do componente" },
      { name: "height", type: "number | string", default: "300", description: "Altura do componente" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "price-table",
    title: "Price Table",
    group: "display",
    description: "Pricing plans table with CTA buttons, feature rows and highlighted plan column.",
    filePath: "src/components/ui/cn/price-table/PriceTable.tsx",
    props: [
      { name: "plans", type: "PricePlan[]", required: true, description: "Array de planos com preço, nome e CTA" },
      {
        name: "features",
        type: "PriceFeature[]",
        required: true,
        description: "Linhas de features com disponibilidade por plano",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "gradient-border",
    title: "Gradient Border",
    group: "display",
    description: "Animated spinning or pulsing gradient border wrapper for any content.",
    filePath: "src/components/ui/cn/gradient-border/GradientBorder.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Conteúdo interno" },
      {
        name: "colors",
        type: "string[]",
        default: "[violet, patina, kinpaku, rose]",
        description: "Array de cores do gradiente",
      },
      { name: "borderWidth", type: "number", default: "2", description: "Espessura da borda (px)" },
      { name: "borderRadius", type: "number", default: "12", description: "Border-radius (px)" },
      { name: "speed", type: "number", default: "3", description: "Velocidade da animação (s)" },
      { name: "variant", type: "'spin' | 'pulse' | 'static'", default: "'spin'", description: "Tipo de animação" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "glass-card",
    title: "Glass Card",
    group: "display",
    description: "Frosted glass card with configurable backdrop blur, opacity and border.",
    filePath: "src/components/ui/cn/glass-card/GlassCard.tsx",
    props: [
      { name: "children", type: "React.ReactNode", description: "Conteúdo do card" },
      { name: "blur", type: "number", default: "12", description: "Intensidade do blur (px)" },
      { name: "opacity", type: "number", default: "0.1", description: "Opacidade do fundo (0-1)" },
      { name: "border", type: "boolean", default: "true", description: "Exibir borda sutil" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "shortcut-key",
    title: "Shortcut Key",
    group: "display",
    description: "Keyboard shortcut display with special key symbols and size/variant options.",
    filePath: "src/components/ui/cn/shortcut-key/ShortcutKey.tsx",
    props: [
      { name: "keys", type: "string[]", required: true, description: "Array de teclas a exibir (ex: ['⌘', 'K'])" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho visual" },
      { name: "variant", type: "'default' | 'filled'", default: "'default'", description: "Estilo do badge" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "morphing-text",
    title: "Morphing Text",
    group: "display",
    description: "Animated cycling text that morphs between words with blur transition.",
    filePath: "src/components/ui/cn/morphing-text/MorphingText.tsx",
    props: [
      { name: "words", type: "string[]", required: true, description: "Array de palavras/frases para ciclar" },
      { name: "interval", type: "number", default: "2000", description: "Intervalo entre mudanças (ms)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "swipe-card",
    title: "Swipe Card",
    group: "display",
    description: "Tinder-style stacked cards with mouse drag to dismiss left or right.",
    filePath: "src/components/ui/cn/swipe-card/SwipeCard.tsx",
    props: [
      { name: "items", type: "SwipeCardItem[]", required: true, description: "Array de { id, children }" },
      {
        name: "onSwipeLeft",
        type: "(id: string | number) => void",
        description: "Callback ao descartar para esquerda",
      },
      {
        name: "onSwipeRight",
        type: "(id: string | number) => void",
        description: "Callback ao descartar para direita",
      },
      { name: "threshold", type: "number", default: "100", description: "Distância mínima para disparar swipe (px)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "pin-board",
    title: "Pin Board",
    group: "display",
    description: "Draggable sticky notes on a free-position board with add and delete.",
    filePath: "src/components/ui/cn/pin-board/PinBoard.tsx",
    props: [
      { name: "notes", type: "PinNote[]", description: "Notas controladas" },
      { name: "defaultNotes", type: "PinNote[]", description: "Notas iniciais (não-controlado)" },
      { name: "onChange", type: "(notes: PinNote[]) => void", description: "Callback ao mover/criar/deletar notas" },
      { name: "width", type: "number | string", default: "'100%'", description: "Largura do board" },
      { name: "height", type: "number | string", default: "400", description: "Altura do board" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro board" },
    ],
  },
  {
    name: "sparkline",
    title: "Sparkline",
    group: "charts",
    description: "Inline mini chart (line, bar or area) for trend visualization in small spaces.",
    filePath: "src/components/ui/cn/sparkline/Sparkline.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "data",
        type: "number[]",
        required: true,
        description: "Série de valores numéricos",
      },
      {
        name: "type",
        type: "'line' | 'bar' | 'area'",
        default: "'line'",
        description: "Tipo do gráfico",
      },
      {
        name: "width",
        type: "number",
        default: "80",
        description: "Largura em px",
      },
      {
        name: "height",
        type: "number",
        default: "32",
        description: "Altura em px",
      },
      {
        name: "color",
        type: "string",
        description: "Cor customizada (sobrescreve `intent`) — aceita qualquer valor CSS válido",
      },
      {
        name: "intent",
        type: "'primary' | 'success' | 'warning' | 'danger' | 'neutral'",
        default: "'primary'",
        description: "Cor do gráfico via token de intent",
      },
      {
        name: "strokeWidth",
        type: "number",
        default: "1.5",
        description: "Espessura da linha (tipos line/area)",
      },
      {
        name: "filled",
        type: "boolean",
        default: "false",
        description: "Preenche a área abaixo da linha",
      },
      {
        name: "ariaLabel",
        type: "string",
        description: "Nome acessível do gráfico; sem isso, um resumo é gerado a partir de `data`",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro svg" },
    ],
  },
  {
    name: "bar-chart",
    title: "Bar Chart",
    group: "charts",
    description: "Vertical bar chart with labels, value display, animation and custom colors.",
    filePath: "src/components/ui/cn/bar-chart/BarChart.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "data",
        type: "BarChartItem[]",
        required: true,
        description: "Série de dados: { label, value, color? }",
      },
      {
        name: "height",
        type: "number",
        default: "200",
        description: "Altura do gráfico em px",
      },
      {
        name: "barWidth",
        type: "number",
        default: "36",
        description: "Largura de cada barra em px",
      },
      {
        name: "gap",
        type: "number",
        default: "12",
        description: "Espaço entre barras em px",
      },
      {
        name: "showValues",
        type: "boolean",
        default: "true",
        description: "Exibe valores sobre as barras",
      },
      {
        name: "color",
        type: "string",
        default: "undefined",
        description: "Cor CSS padrão das barras (sobrepõe intent)",
      },
      {
        name: "animate",
        type: "boolean",
        default: "true",
        description: "Anima a entrada das barras ao entrar na viewport",
      },
    ],
  },
  {
    name: "line-chart",
    title: "Line Chart",
    group: "charts",
    description:
      "ECharts multi-series line chart with area fill, dots, grid, legend, responsive width, a goal/average reference line and step interpolation.",
    filePath: "src/components/ui/cn/line-chart/LineChart.tsx",
    peerDeps: ["@/lib/utils", "@/lib/echarts"],
    keywords: ["reference line", "linha de meta", "goal line", "average line", "step", "degrau", "interpolação"],
    variants: [
      {
        prop: "referenceLine",
        value: "{ value, label? }",
        label: "Reference line",
        status: "stable",
        note: "Linha horizontal de meta/média com rótulo, desenhada via markLine nativo do ECharts. Origem: shadcndashboard, aprovado em docs/component-import/variant-intake/DECISIONS.md #9.",
      },
      {
        prop: "step",
        value: "'start' | 'middle' | 'end'",
        label: "Step interpolation",
        status: "stable",
        note: "Interpolação em degrau nativa do ECharts (line series `step`) em vez de reta entre pontos — compartilhada com Area Chart. Origem: DECISIONS.md (interpolação step, item compartilhado).",
      },
    ],
    props: [
      {
        name: "series",
        type: "LineChartSeries[]",
        required: true,
        description: "Séries: { label, data: number[], color? }",
      },
      {
        name: "labels",
        type: "string[]",
        default: "undefined",
        description: "Labels do eixo X",
      },
      {
        name: "height",
        type: "number",
        default: "200",
        description: "Altura em px",
      },
      {
        name: "showArea",
        type: "boolean",
        default: "true",
        description: "Preenche a área abaixo da linha",
      },
      {
        name: "showDots",
        type: "boolean",
        default: "true",
        description: "Exibe pontos nos dados",
      },
      {
        name: "showGrid",
        type: "boolean",
        default: "true",
        description: "Exibe linhas de grade horizontal",
      },
      {
        name: "showLegend",
        type: "boolean",
        default: "true",
        description: "Exibe legenda das séries",
      },
      {
        name: "referenceLine",
        type: "{ value: number; label?: string; color?: string }",
        default: "undefined",
        description: "Linha horizontal de meta/média com rótulo (markLine nativo do ECharts)",
      },
      {
        name: "step",
        type: "'start' | 'middle' | 'end'",
        default: "undefined",
        description: "Interpolação em degrau em vez de reta entre pontos",
      },
    ],
  },
  {
    name: "donut-chart",
    title: "Donut Chart",
    group: "charts",
    description: "ECharts donut chart (hollow ring) with segments, legend and optional center label/value.",
    filePath: "src/components/ui/cn/donut-chart/DonutChart.tsx",
    peerDeps: ["@/lib/utils", "@/lib/echarts"],
    props: [
      {
        name: "segments",
        type: "DonutSegment[]",
        required: true,
        description: "Fatias: { label, value, color? }",
      },
      {
        name: "size",
        type: "number",
        default: "160",
        description: "Diâmetro do donut em px",
      },
      {
        name: "strokeWidth",
        type: "number",
        default: "28",
        description: "Espessura do anel em px",
      },
      {
        name: "showLegend",
        type: "boolean",
        default: "true",
        description: "Exibe legenda das fatias",
      },
      {
        name: "centerLabel",
        type: "string",
        default: "undefined",
        description: "Texto secundário no centro",
      },
      {
        name: "centerValue",
        type: "string | number",
        default: "undefined",
        description: "Valor principal exibido no centro",
      },
    ],
  },
  // ── pie-chart
  {
    name: "pie-chart",
    title: "Pie Chart",
    group: "charts",
    description: "ECharts pie chart (filled slices, no hole) with segments and legend.",
    filePath: "src/components/ui/cn/pie-chart/PieChart.tsx",
    peerDeps: ["@/lib/utils", "@/lib/echarts"],
    props: [
      {
        name: "segments",
        type: "PieSegment[]",
        required: true,
        description: "Fatias: { label, value, color? }",
      },
      {
        name: "size",
        type: "number",
        default: "160",
        description: "Diâmetro do círculo em px",
      },
      {
        name: "showLegend",
        type: "boolean",
        default: "true",
        description: "Exibe legenda das fatias",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "area-chart",
    title: "Area Chart",
    group: "charts",
    description:
      "ECharts multi-series area chart with stacked mode, gradient, tooltip, grid, legend and step interpolation.",
    filePath: "src/components/ui/cn/area-chart/AreaChart.tsx",
    peerDeps: ["@/lib/utils", "@/lib/echarts"],
    keywords: ["step", "degrau", "interpolação"],
    variants: [
      {
        prop: "step",
        value: "'start' | 'middle' | 'end'",
        label: "Step interpolation",
        status: "stable",
        note: "Interpolação em degrau nativa do ECharts (line series `step`) em vez de reta entre pontos — compartilhada com Line Chart.",
      },
    ],
    props: [
      {
        name: "data",
        type: "AreaChartDataPoint[]",
        required: true,
        description: "Array de pontos: { label, [seriesKey]: number }",
      },
      {
        name: "series",
        type: "AreaChartSeries[]",
        required: true,
        description: "Séries: { key, label?, color? }",
      },
      {
        name: "height",
        type: "number",
        default: "200",
        description: "Altura em px",
      },
      {
        name: "showGrid",
        type: "boolean",
        default: "true",
        description: "Exibe linhas de grade",
      },
      {
        name: "showLegend",
        type: "boolean",
        default: "true",
        description: "Exibe legenda das séries",
      },
      {
        name: "showTooltip",
        type: "boolean",
        default: "true",
        description: "Exibe tooltip ao passar o mouse",
      },
      {
        name: "stacked",
        type: "boolean",
        default: "false",
        description: "Empilha as séries",
      },
      {
        name: "gradient",
        type: "boolean",
        default: "true",
        description: "Aplica gradiente vertical nas áreas",
      },
      {
        name: "step",
        type: "'start' | 'middle' | 'end'",
        default: "undefined",
        description: "Interpolação em degrau em vez de reta entre pontos",
      },
    ],
  },
  {
    name: "radar-chart",
    title: "Radar Chart",
    group: "charts",
    description: "ECharts radar/spider chart with configurable axes, multiple series, levels and legend.",
    filePath: "src/components/ui/cn/radar-chart/RadarChart.tsx",
    peerDeps: ["@/lib/utils", "@/lib/echarts"],
    props: [
      {
        name: "axes",
        type: "RadarAxis[]",
        required: true,
        description: "Eixos: { label, max? }",
      },
      {
        name: "series",
        type: "RadarSeries[]",
        required: true,
        description: "Séries: { label, data: number[], color? }",
      },
      {
        name: "size",
        type: "number",
        default: "240",
        description: "Dimensão do SVG em px",
      },
      {
        name: "levels",
        type: "number",
        default: "4",
        description: "Número de polígonos de referência (grid)",
      },
      {
        name: "showLegend",
        type: "boolean",
        default: "true",
        description: "Exibe legenda das séries",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container",
      },
    ],
  },
  // ── radial-bar-chart
  {
    name: "radial-bar-chart",
    title: "Radial Bar Chart",
    group: "charts",
    description: "Multi-series radial bar chart (concentric arcs) powered by the shared ECharts infrastructure.",
    filePath: "src/components/ui/cn/radial-bar-chart/RadialBarChart.tsx",
    peerDeps: ["@/lib/utils", "@/lib/echarts"],
    props: [
      {
        name: "segments",
        type: "RadialBarSegment[]",
        required: true,
        description: "Séries: { label, value, color? }",
      },
      {
        name: "size",
        type: "number",
        default: "240",
        description: "Dimensão do gráfico em px",
      },
      {
        name: "showLegend",
        type: "boolean",
        default: "true",
        description: "Exibe legenda das séries",
      },
      {
        name: "showTooltip",
        type: "boolean",
        default: "true",
        description: "Exibe tooltip ao passar o mouse",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "funnel-chart",
    title: "Funnel Chart",
    group: "charts",
    description: "Vertical funnel chart with conversion rates, percentages and configurable colors.",
    filePath: "src/components/ui/cn/funnel-chart/FunnelChart.tsx",
    peerDeps: ["@/lib/utils", "@/lib/echarts"],
    props: [
      {
        name: "stages",
        type: "FunnelStage[]",
        required: true,
        description: "Estágios do funil: { label, value, color? }",
      },
      {
        name: "showValues",
        type: "boolean",
        default: "true",
        description: "Exibe valores absolutos",
      },
      {
        name: "showPercent",
        type: "boolean",
        default: "true",
        description: "Exibe percentual relativo ao primeiro estágio",
      },
      {
        name: "showConversion",
        type: "boolean",
        default: "true",
        description: "Exibe taxa de conversão entre estágios",
      },
    ],
  },
  {
    name: "typewriter",
    title: "Typewriter",
    group: "display",
    description: "Animated typewriter that types, pauses and deletes cycling text strings.",
    filePath: "src/components/ui/cn/typewriter/Typewriter.tsx",
    props: [
      { name: "texts", type: "string[]", required: true, description: "Array de textos para ciclar" },
      { name: "speed", type: "number", default: "80", description: "Velocidade de digitação (ms/char)" },
      { name: "deleteSpeed", type: "number", default: "40", description: "Velocidade de apagar (ms/char)" },
      { name: "pauseDuration", type: "number", default: "1500", description: "Pausa no final de cada texto (ms)" },
      { name: "loop", type: "boolean", default: "true", description: "Ciclar indefinidamente" },
      { name: "cursor", type: "boolean", default: "true", description: "Exibir cursor piscante" },
      { name: "cursorChar", type: "string", default: "'|'", description: "Caractere do cursor" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "audio-waveform",
    title: "Audio Waveform",
    group: "display",
    description: "Animated bar waveform visualization that bounces when playing=true.",
    filePath: "src/components/ui/cn/audio-waveform/AudioWaveform.tsx",
    props: [
      { name: "playing", type: "boolean", default: "false", description: "Ativa a animação das barras" },
      { name: "bars", type: "number", default: "20", description: "Número de barras" },
      { name: "color", type: "string", default: "'var(--ks-primary)'", description: "Cor das barras" },
      { name: "height", type: "number", default: "40", description: "Altura da visualização (px)" },
      { name: "variant", type: "'bars' | 'wave' | 'pulse'", default: "'bars'", description: "Estilo visual" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "tilt-card",
    title: "Tilt Card",
    group: "display",
    description: "3D mouse-tracked tilt effect with optional glare highlight on hover.",
    filePath: "src/components/ui/cn/tilt-card/TiltCard.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Conteúdo do card" },
      { name: "maxTilt", type: "number", default: "15", description: "Ângulo máximo de inclinação (graus)" },
      { name: "scale", type: "number", default: "1.04", description: "Escala ao fazer hover" },
      { name: "perspective", type: "number", default: "800", description: "Profundidade de perspectiva (px)" },
      { name: "glare", type: "boolean", default: "true", description: "Ativar efeito de reflexo" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "stat",
    title: "Stat",
    group: "display",
    description: "KPI stat card with value, label, trend, icon, 5 intents and metric (sparkline) / grid modes.",
    filePath: "src/components/ui/cn/stat/Stat.tsx",
    peerDeps: ["@/lib/utils"],
    absorbs: ["metric-card", "stats-card"],
    keywords: ["kpi", "metric card", "metric-card", "stats card", "stats-card", "sparkline", "grid"],
    variants: [
      {
        prop: "mode",
        value: "metric",
        label: "Metric (sparkline)",
        status: "stable",
        note: "Card com unidade + sparkline — absorvido pelo Super (ex-MetricCard).",
        aliases: ["metric card", "metric-card", "sparkline"],
      },
      {
        prop: "mode",
        value: "grid",
        label: "Stats grid",
        status: "stable",
        note: "Grade de múltiplos stats — absorvido pelo Super (ex-StatsCard).",
        aliases: ["stats card", "stats-card", "grid"],
      },
    ],
    props: [
      {
        name: "mode",
        type: "'single' | 'metric' | 'grid'",
        default: "'single'",
        description: "Valor único (padrão), 'metric' (unidade + sparkline) ou 'grid' (grade de stats)",
      },
      {
        name: "unit",
        type: "string",
        default: "undefined",
        description: "mode='metric': unidade exibida ao lado do valor",
      },
      {
        name: "sparkline",
        type: "number[]",
        default: "undefined",
        description: "mode='metric': série de pontos do mini-gráfico",
      },
      {
        name: "stats",
        type: "StatItem[]",
        default: "undefined",
        description: "mode='grid': lista de stats { label, value, change?, trend?, icon? }",
      },
      {
        name: "cols",
        type: "2 | 3 | 4",
        default: "3",
        description: "mode='grid': número de colunas da grade",
      },
      {
        name: "label",
        type: "string",
        required: true,
        description: "Rótulo descritivo da métrica",
      },
      {
        name: "value",
        type: "string | number",
        required: true,
        description: "Valor principal exibido em destaque",
      },
      {
        name: "description",
        type: "string",
        default: "undefined",
        description: "Texto secundário de contexto",
      },
      {
        name: "trend",
        type: "'up' | 'down' | 'neutral'",
        default: "undefined",
        description: "Direção da tendência (ícone de seta)",
      },
      {
        name: "trendValue",
        type: "string",
        default: "undefined",
        description: "Texto da variação (ex: '+12.5%')",
      },
      {
        name: "icon",
        type: "ReactNode",
        default: "undefined",
        description: "Ícone exibido ao lado do valor",
      },
      {
        name: "intent",
        type: "'default' | 'primary' | 'success' | 'warning' | 'danger'",
        default: "'default'",
        description: "Esquema de cor do card",
      },
      {
        name: "loading",
        type: "boolean",
        default: "false",
        description: "Exibe skeleton de carregamento",
      },
    ],
  },
  {
    name: "text-gradient",
    title: "Text Gradient",
    group: "display",
    description: "Inline gradient text with optional animated flow and custom color stops.",
    filePath: "src/components/ui/cn/text-gradient/TextGradient.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Texto com gradiente" },
      { name: "from", type: "string", description: "Cor inicial do gradiente" },
      { name: "to", type: "string", description: "Cor final do gradiente" },
      { name: "via", type: "string", description: "Cor intermediária opcional" },
      { name: "direction", type: "string", default: "'to right'", description: "Direção CSS do gradiente" },
      { name: "animate", type: "boolean", default: "false", description: "Animar o fluxo do gradiente" },
      {
        name: "as",
        type: "'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'p'",
        default: "'span'",
        description: "Elemento HTML a renderizar",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "text-shine",
    title: "Text Shine",
    group: "display",
    description: "Inline text with a static brightness sweep looping across it — CSS-only, no library.",
    filePath: "src/components/ui/cn/text-shine/TextShine.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["shine", "shiny text", "brilho", "sweep"],
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Texto com o brilho aplicado" },
      { name: "duration", type: "number", default: "4", description: "Segundos por ciclo do brilho" },
      {
        name: "as",
        type: "'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'p'",
        default: "'span'",
        description: "Elemento HTML a renderizar",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "text-wave",
    title: "Text Wave",
    group: "display",
    description: "Per-character opacity wave shimmer, staggered via motion — accessible full text in aria-label.",
    filePath: "src/components/ui/cn/text-wave/TextWave.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    keywords: ["wave", "shimmer", "stagger", "per-character"],
    props: [
      { name: "children", type: "string", required: true, description: "Texto (string pura, dividido em caracteres)" },
      {
        name: "duration",
        type: "number",
        default: "1.2",
        description: "Segundos por ciclo de pulso de cada caractere",
      },
      {
        name: "staggerDelay",
        type: "number",
        default: "0.05",
        description: "Atraso entre o pulso de um caractere e o do próximo",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "video-card",
    title: "Video Card",
    group: "display",
    description: "Video thumbnail card with play overlay, duration badge and category pill.",
    filePath: "src/components/ui/cn/video-card/VideoCard.tsx",
    props: [
      { name: "src", type: "string", description: "URL do vídeo — usada pro preview mudo em hover" },
      { name: "poster", type: "string", description: "URL da thumbnail" },
      { name: "title", type: "string", description: "Título do vídeo" },
      { name: "description", type: "string", description: "Descrição curta" },
      { name: "duration", type: "string", description: "Duração formatada (ex: '3:45')" },
      { name: "category", type: "string", description: "Tag de categoria" },
      { name: "views", type: "string | number", description: "Contagem de visualizações" },
      { name: "href", type: "string", description: "URL de destino ao clicar" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "grid-pattern",
    title: "Grid Pattern",
    group: "display",
    description: "SVG background pattern (dots, lines, cross, grid) as decorative layer.",
    filePath: "src/components/ui/cn/grid-pattern/GridPattern.tsx",
    // NÃO absorve particle-field de fato — implementações totalmente separadas (SVG data-URI
    // estático vs. canvas com física de partículas via requestAnimationFrame). `type` do
    // GridPattern nunca teve variante "particles" de verdade (buildPattern só resolve
    // 'dots'|'lines'|'cross'|'grid'). O `absorbs` antigo escondia o particle-field, real e
    // funcional, da sidebar via getVisibleComponents(). Ver ParticleField.tsx.
    keywords: ["background", "pattern", "decorative"],
    props: [
      { name: "type", type: "'dots' | 'lines' | 'cross' | 'grid'", default: "'dots'", description: "Estilo do padrão" },
      { name: "size", type: "number", default: "24", description: "Espaçamento do padrão (px)" },
      { name: "color", type: "string", default: "'currentColor'", description: "Cor das linhas/pontos" },
      { name: "opacity", type: "number", default: "0.15", description: "Opacidade do padrão" },
      { name: "children", type: "React.ReactNode", description: "Conteúdo sobreposto ao padrão" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline" },
    ],
  },
  {
    name: "spotlight",
    title: "Spotlight",
    group: "display",
    description: "Mouse-tracked radial spotlight effect wrapper with configurable color.",
    filePath: "src/components/ui/cn/spotlight/Spotlight.tsx",
    props: [
      { name: "children", type: "React.ReactNode", description: "Conteúdo dentro da área do spotlight" },
      { name: "color", type: "string", default: "'var(--ks-violet-soft)'", description: "Cor do spotlight" },
      { name: "size", type: "number", default: "300", description: "Diâmetro do spotlight (px)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "data-grid",
    title: "Data Grid",
    group: "data",
    description: "Lightweight data grid with sorting, row selection, sticky header and custom cell renderers.",
    filePath: "src/components/ui/cn/data-grid/DataGrid.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "columns",
        type: "DataGridColumn[]",
        required: true,
        description: "Definição das colunas: { key, header, width?, sortable?, render?, align? }",
      },
      {
        name: "rows",
        type: "T[]",
        required: true,
        description: "Array de registros",
      },
      {
        name: "getRowKey",
        type: "(row: T, index: number) => string",
        default: "undefined",
        description: "Função para obter chave única por linha",
      },
      {
        name: "selectable",
        type: "boolean",
        default: "false",
        description: "Habilita checkboxes de seleção por linha",
      },
      {
        name: "selectedKeys",
        type: "string[]",
        default: "undefined",
        description: "Chaves das linhas selecionadas (controlled)",
      },
      {
        name: "onSelectionChange",
        type: "(keys: string[]) => void",
        default: "undefined",
        description: "Callback quando a seleção muda",
      },
      {
        name: "stickyHeader",
        type: "boolean",
        default: "false",
        description: "Fixa o cabeçalho ao rolar",
      },
      {
        name: "striped",
        type: "boolean",
        default: "false",
        description: "Alterna cor de fundo nas linhas",
      },
    ],
  },
  {
    name: "data-list",
    title: "Data List",
    group: "data",
    description: "Definition list with horizontal, vertical and grid layouts, striped and bordered variants.",
    filePath: "src/components/ui/cn/data-list/DataList.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "items",
        type: "DataListItem[]",
        required: true,
        description: "Lista de pares: { label, value: ReactNode, span? }",
      },
      {
        name: "layout",
        type: "'horizontal' | 'vertical' | 'grid'",
        default: "'horizontal'",
        description: "Orientação dos pares label/valor",
      },
      {
        name: "columns",
        type: "number",
        default: "2",
        description: "Colunas no layout grid",
      },
      {
        name: "striped",
        type: "boolean",
        default: "false",
        description: "Alterna fundo nas linhas ímpares",
      },
      {
        name: "bordered",
        type: "boolean",
        default: "false",
        description: "Adiciona borda em cada item",
      },
      {
        name: "compact",
        type: "boolean",
        default: "false",
        description: "Reduz espaçamento interno",
      },
    ],
  },
  {
    name: "table",
    title: "Data Table",
    group: "data",
    description:
      "Feature-rich table with sorting, filtering, pagination, selection, sticky header and grid/list/tree modes.",
    filePath: "src/components/ui/cn/table/Table.tsx",
    peerDeps: ["@/lib/utils"],
    absorbs: ["data-grid", "data-list", "tree-table"],
    keywords: ["data grid", "data-grid", "data list", "data-list", "tree table", "tree-table", "hierarchical", "grid"],
    variants: [
      {
        prop: "variant",
        value: "grid",
        label: "Data grid",
        status: "stable",
        note: "Grid completo com paginação — absorvido pelo Super (ex-DataGrid).",
        aliases: ["data grid", "data-grid"],
      },
      {
        prop: "variant",
        value: "list",
        label: "Data list",
        status: "stable",
        note: "Definition list / cards — absorvido pelo Super (ex-DataList).",
        aliases: ["data list", "data-list"],
      },
      {
        prop: "variant",
        value: "tree",
        label: "Tree table",
        status: "stable",
        note: "Tabela hierárquica — absorvido pelo Super (ex-TreeTable).",
        aliases: ["tree table", "tree-table", "hierarchical"],
      },
    ],
    props: [
      {
        name: "variant",
        type: "'table' | 'grid' | 'list' | 'tree'",
        default: "'table'",
        description:
          "Seleciona o renderizador: 'table' (completo), 'grid' (DataGrid leve), 'list' (definition list/cards) ou 'tree' (linhas hierárquicas)",
      },
      {
        name: "rows",
        type: "T[] | TreeTableRow<T>[]",
        default: "undefined",
        description: "Registros das variantes 'grid' e 'tree' (substitui `data` nessas variantes)",
      },
      {
        name: "items",
        type: "DataListItem[]",
        default: "undefined",
        description: "variant='list': itens { label, value, span? }",
      },
      {
        name: "layout",
        type: "'horizontal' | 'vertical' | 'grid'",
        default: "'horizontal'",
        description: "variant='list': disposição dos itens",
      },
      {
        name: "defaultExpanded",
        type: "boolean",
        default: "false",
        description: "variant='tree': expande todas as linhas por padrão",
      },
      {
        name: "columns",
        type: "ColumnDef<TRow>[]",
        required: true,
        description: "Definição das colunas: { key, header, cell?, sortable?, filterable?, align?, ... }",
      },
      {
        name: "data",
        type: "TRow[]",
        required: true,
        description: "Array de registros a exibir",
      },
      {
        name: "selectable",
        type: "boolean",
        default: "false",
        description: "Habilita checkboxes de seleção por linha",
      },
      {
        name: "defaultPageSize",
        type: "number",
        default: "10",
        description: "Número de linhas por página inicial",
      },
      {
        name: "pageSizeOptions",
        type: "number[]",
        default: "[10, 25, 50]",
        description: "Opções de tamanho de página",
      },
      {
        name: "stickyHeader",
        type: "boolean",
        default: "false",
        description: "Fixa o cabeçalho ao rolar",
      },
      {
        name: "striped",
        type: "boolean",
        default: "false",
        description: "Alterna cor de fundo nas linhas",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Densidade das linhas",
      },
      {
        name: "loading",
        type: "boolean",
        default: "false",
        description: "Exibe estado de carregamento",
      },
      {
        name: "emptyMessage",
        type: "string",
        default: "undefined",
        description: "Mensagem quando não há dados",
      },
      {
        name: "onRowClick",
        type: "(row: TRow) => void",
        default: "undefined",
        description: "Callback ao clicar em uma linha",
      },
    ],
  },
  {
    name: "tree-table",
    title: "Tree Table",
    group: "data",
    description: "Hierarchical table with expand/collapse for nested rows and custom cell renderers.",
    filePath: "src/components/ui/cn/tree-table/TreeTable.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "columns",
        type: "TreeTableColumn[]",
        required: true,
        description: "Definição das colunas: { key, header, width?, render? }",
      },
      {
        name: "rows",
        type: "TreeTableRow[]",
        required: true,
        description: "Árvore de registros: { id, data, children? }",
      },
      {
        name: "defaultExpanded",
        type: "boolean",
        default: "false",
        description: "Expande todos os nós ao renderizar",
      },
    ],
  },
  {
    name: "comparison-table",
    title: "Comparison Table",
    group: "data",
    description: "Feature comparison table with highlighted columns, group headers and check/cross values.",
    filePath: "src/components/ui/cn/comparison-table/ComparisonTable.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "columns",
        type: "ComparisonColumn[]",
        required: true,
        description: "Colunas: { key, label, highlight?, badge? }",
      },
      {
        name: "rows",
        type: "ComparisonRow[]",
        required: true,
        description: "Linhas: { feature, group?, values: Record<key, boolean|string|ReactNode>, tooltip? }",
      },
      {
        name: "stickyHeader",
        type: "boolean",
        default: "false",
        description: "Fixa o cabeçalho ao rolar",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "kanban",
    title: "Kanban",
    group: "data",
    description: "Drag-and-drop Kanban board with columns, cards, intent colors and change callback.",
    filePath: "src/components/ui/cn/kanban/Kanban.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "columns",
        type: "KanbanColumn[]",
        required: true,
        description: "Colunas com cards: { id, title, cards: KanbanCard[], intent? }",
      },
      {
        name: "onChange",
        type: "(columns: KanbanColumn[]) => void",
        default: "undefined",
        description: "Callback quando um card é movido entre colunas",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container",
      },
    ],
  },
  {
    name: "json-viewer",
    title: "JSON Viewer",
    group: "data",
    description: "Collapsible JSON tree viewer with syntax highlighting and configurable expand depth.",
    filePath: "src/components/ui/cn/json-viewer/JsonViewer.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "data",
        type: "unknown",
        required: true,
        description: "Objeto/array JSON a visualizar",
      },
      {
        name: "defaultExpandDepth",
        type: "number",
        default: "2",
        description: "Profundidade inicial de expansão automática",
      },
      {
        name: "name",
        type: "string",
        default: "undefined",
        description: "Nome do nó raiz exibido",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container",
      },
    ],
  },
  {
    name: "code-diff",
    title: "Code Diff",
    group: "data",
    description: "Side-by-side or unified code diff viewer with line numbers and added/removed highlighting.",
    filePath: "src/components/ui/cn/code-diff/CodeDiff.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "before",
        type: "string",
        required: true,
        description: "Conteúdo original (antes)",
      },
      {
        name: "after",
        type: "string",
        required: true,
        description: "Conteúdo modificado (depois)",
      },
      {
        name: "language",
        type: "string",
        default: "undefined",
        description: "Linguagem para highlight (ex: 'typescript')",
      },
      {
        name: "filename",
        type: "string",
        default: "undefined",
        description: "Nome do arquivo exibido no cabeçalho",
      },
      {
        name: "showLineNumbers",
        type: "boolean",
        default: "true",
        description: "Exibe números de linha",
      },
      {
        name: "splitView",
        type: "boolean",
        default: "false",
        description: "Exibe before e after lado a lado",
      },
      {
        name: "maxHeight",
        type: "number",
        default: "undefined",
        description: "Altura máxima com scroll vertical",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "bento-grid",
    title: "Bento Grid",
    group: "layout",
    description: "CSS grid bento layout with configurable column/row spans and gap.",
    filePath: "src/components/ui/cn/bento-grid/BentoGrid.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "items",
        type: "BentoItem[]",
        required: true,
        description: "Itens: { id, colSpan?: 1|2|3|4, rowSpan?: 1|2, className?, children? }",
      },
      {
        name: "cols",
        type: "3 | 4",
        default: "3",
        description: "Número de colunas do grid",
      },
      {
        name: "gap",
        type: "number",
        default: "16",
        description: "Espaço entre os itens em px",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "scroll-progress",
    title: "Scroll Progress",
    group: "layout",
    description: "Fixed progress bar tracking scroll position on the page or a container element.",
    filePath: "src/components/ui/cn/scroll-progress/ScrollProgress.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "target",
        type: "'page' | React.RefObject<HTMLElement>",
        default: "'page'",
        description: "Alvo do rastreamento de scroll",
      },
      {
        name: "height",
        type: "number",
        default: "3",
        description: "Espessura da barra em px",
      },
      {
        name: "color",
        type: "string",
        default: "undefined",
        description: "Cor CSS da barra (padrão: var(--ks-primary))",
      },
      {
        name: "position",
        type: "'top' | 'bottom'",
        default: "'top'",
        description: "Posição da barra na tela",
      },
      {
        name: "zIndex",
        type: "number",
        default: "9999",
        description: "Z-index da barra",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pra barra",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pra barra",
      },
    ],
  },
  {
    name: "direction",
    title: "Direction",
    group: "layout",
    description:
      "LTR/RTL text direction context — thin layer over @radix-ui/react-direction with a real dir attribute.",
    filePath: "src/components/ui/cn/direction/Direction.tsx",
    peerDeps: ["@radix-ui/react-direction"],
    keywords: ["rtl", "ltr", "direction provider", "bidi", "arabic", "hebrew", "useDirection"],
    props: [
      {
        name: "DirectionProvider",
        type: "{ dir: 'ltr' | 'rtl'; children: React.ReactNode }",
        description: "Envolve a árvore que deve herdar a direção — soma dir= no DOM e no contexto do Radix",
      },
      {
        name: "useDirection",
        type: "() => 'ltr' | 'rtl'",
        description: "Lê a direção do DirectionProvider mais próximo (default 'ltr' sem nenhum acima)",
      },
    ],
  },
  {
    name: "dock",
    title: "Dock",
    group: "layout",
    description: "macOS-style app dock with cosine proximity magnification and click bounce.",
    filePath: "src/components/ui/cn/dock/Dock.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    keywords: ["dock", "macos", "taskbar", "app launcher", "magnification", "magnificacao", "barra de apps"],
    props: [
      {
        name: "apps",
        type: "DockApp[]",
        required: true,
        description: "Array de { id, name, icon: ReactNode }",
      },
      { name: "openApps", type: "string[]", description: "IDs dos apps abertos (mostra dot indicador)" },
      { name: "onAppClick", type: "(appId: string) => void", description: "Callback ao clicar num app" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "draggable",
    title: "Draggable",
    group: "layout",
    description: "Drag-and-drop sortable list (vertical or horizontal) with optional handle.",
    filePath: "src/components/ui/cn/draggable/Draggable.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "items",
        type: "DraggableItem[]",
        required: true,
        description: "Lista de itens: { id, content: ReactNode }",
      },
      {
        name: "onChange",
        type: "(items: DraggableItem[]) => void",
        default: "undefined",
        description: "Callback com nova ordem após drag",
      },
      {
        name: "direction",
        type: "'vertical' | 'horizontal'",
        default: "'vertical'",
        description: "Direção do drag",
      },
      {
        name: "handle",
        type: "boolean",
        default: "false",
        description: "Exibe alça de arraste em vez de arrastar pelo item inteiro",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro wrapper",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro wrapper",
      },
    ],
  },
  {
    name: "image-cropper",
    title: "Image Cropper",
    group: "layout",
    description: "Interactive image crop tool with drag/resize crop area and aspect ratio constraint.",
    filePath: "src/components/ui/cn/image-cropper/ImageCropper.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "src",
        type: "string",
        required: true,
        description: "URL da imagem a ser recortada",
      },
      {
        name: "aspect",
        type: "number",
        default: "undefined",
        description: "Proporção width/height obrigatória (ex: 16/9, 1)",
      },
      {
        name: "onCrop",
        type: "(area: CropArea) => void",
        default: "undefined",
        description: "Callback com área recortada: { x, y, width, height }",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container",
      },
    ],
  },
  {
    name: "resizable",
    title: "Resizable",
    group: "layout",
    description: "Two-pane split layout with draggable divider, horizontal or vertical direction.",
    filePath: "src/components/ui/cn/resizable/Resizable.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "children",
        type: "[ReactNode, ReactNode]",
        required: true,
        description: "Dois painéis a separar com divisor arrastável",
      },
      {
        name: "direction",
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        description: "Orientação da divisão",
      },
      {
        name: "defaultSize",
        type: "number",
        default: "50",
        description: "Tamanho inicial do primeiro painel em %",
      },
      {
        name: "minSize",
        type: "number",
        default: "10",
        description: "Tamanho mínimo em %",
      },
      {
        name: "maxSize",
        type: "number",
        default: "90",
        description: "Tamanho máximo em %",
      },
      {
        name: "onResize",
        type: "(size: number) => void",
        default: "undefined",
        description: "Callback com tamanho atual em % ao arrastar",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container raiz",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container raiz",
      },
    ],
  },
  {
    name: "infinite-scroll",
    title: "Infinite Scroll",
    group: "layout",
    description: "IntersectionObserver sentinel wrapper that triggers onLoadMore when visible.",
    filePath: "src/components/ui/cn/infinite-scroll/InfiniteScroll.tsx",
    props: [
      { name: "children", type: "ReactNode", required: true, description: "Itens já carregados" },
      { name: "onLoadMore", type: "() => void", required: true, description: "Callback ao atingir o sentinel" },
      { name: "hasMore", type: "boolean", default: "true", description: "Indica se há mais itens para carregar" },
      { name: "isLoading", type: "boolean", default: "false", description: "Estado de carregamento em curso" },
      { name: "threshold", type: "number", default: "0.1", description: "Margem de disparo do IntersectionObserver" },
      { name: "loader", type: "ReactNode", description: "Componente exibido enquanto carrega" },
      { name: "endMessage", type: "ReactNode", description: "Mensagem exibida quando não há mais itens" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "scroll-spy",
    title: "Scroll Spy",
    group: "layout",
    description: "Flat navigation that highlights the active section based on scroll position.",
    filePath: "src/components/ui/cn/scroll-spy/ScrollSpy.tsx",
    peerDeps: ["@/lib/utils"],
    // NÃO absorve table-of-contents de fato — duas implementações paralelas com APIs
    // diferentes (ScrollSpy: lista plana por `depth`, scroll listener; TableOfContents:
    // árvore por `level`, IntersectionObserver, modo controlado via `activeId`). O
    // `absorbs` antigo escondia o table-of-contents, real e funcional, da sidebar via
    // getVisibleComponents(). Ver TableOfContents.tsx.
    keywords: ["scroll nav", "active section", "índice", "navegação"],
    props: [
      {
        name: "items",
        type: "ScrollSpyItem[]",
        required: true,
        description: "Itens de navegação: { id, label, depth? }",
      },
      {
        name: "offset",
        type: "number",
        default: "80",
        description: "Offset vertical do ponto de ativação em px",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline",
      },
    ],
  },
  {
    name: "side-panel",
    title: "Side Panel",
    group: "layout",
    description: "Collapsible side panel layout with main content, configurable width and open state.",
    filePath: "src/components/ui/cn/side-panel/SidePanel.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "panel",
        type: "ReactNode",
        required: true,
        description: "Conteúdo do painel lateral",
      },
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Conteúdo principal",
      },
      {
        name: "open",
        type: "boolean",
        default: "undefined",
        description: "Controla se o painel está aberto (controlled)",
      },
      {
        name: "defaultOpen",
        type: "boolean",
        default: "true",
        description: "Estado inicial (uncontrolled)",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "undefined",
        description: "Callback quando o estado muda",
      },
      {
        name: "side",
        type: "'left' | 'right'",
        default: "'left'",
        description: "Lado onde o painel aparece",
      },
      {
        name: "panelWidth",
        type: "number",
        default: "280",
        description: "Largura em px quando aberto",
      },
      {
        name: "collapsedWidth",
        type: "number",
        default: "0",
        description: "Largura em px quando colapsado",
      },
    ],
  },
  {
    name: "sidebar",
    title: "Sidebar",
    group: "layout",
    description: "Composable app-shell sidebar — provider, collapsible rail, mobile sheet, groups/menu/submenu.",
    filePath: "src/components/ui/cn/sidebar/Sidebar.tsx",
    peerDeps: [
      "@/lib/utils",
      "@/components/ui/cn/button",
      "@/components/ui/cn/input",
      "@/components/ui/cn/skeleton",
      "@/components/ui/cn/tooltip",
      "@radix-ui/react-slot",
    ],
    keywords: ["app shell", "nav lateral", "sidebar app", "collapsible sidebar", "rail", "sheet mobile"],
    props: [
      {
        name: "SidebarProvider",
        type: "{ defaultOpen?, open?, onOpenChange? } & React.ComponentProps<'div'>",
        description: "Contexto raiz — cookie de persistência, atalho ⌘/Ctrl+B, breakpoint mobile (1240px)",
      },
      {
        name: "Sidebar",
        type: "{ side?: 'left'|'right', variant?: 'sidebar'|'floating'|'inset', collapsible?: 'offcanvas'|'icon'|'none' }",
        description: "Painel em si — no mobile vira sheet off-canvas automaticamente",
      },
      {
        name: "SidebarTrigger",
        type: "React.ComponentProps<typeof Button>",
        description: "Botão que chama toggleSidebar() — ícone PanelLeft",
      },
      {
        name: "SidebarInset",
        type: "React.ComponentProps<'main'>",
        description: "Área de conteúdo principal (irmã da Sidebar dentro do Provider)",
      },
      {
        name: "SidebarHeader / SidebarContent / SidebarFooter",
        type: "React.ComponentProps<'div'>",
        description: "Regiões verticais da sidebar",
      },
      {
        name: "SidebarGroup / SidebarGroupLabel / SidebarGroupAction / SidebarGroupContent",
        type: "React.ComponentProps<'div'> (+ asChild em Label/Action)",
        description: "Agrupamento de itens de menu com label opcional",
      },
      {
        name: "SidebarMenu / SidebarMenuItem / SidebarMenuButton",
        type: "SidebarMenuButtonProps: { asChild?, isActive?, variant?, size?, tooltip? }",
        description: "Lista de navegação — tooltip aparece automaticamente quando colapsada em rail de ícone",
      },
      {
        name: "SidebarMenuAction / SidebarMenuBadge / SidebarMenuSkeleton",
        type: "—",
        description: "Ação secundária por item, badge numérico, placeholder de loading",
      },
      {
        name: "SidebarMenuSub / SidebarMenuSubItem / SidebarMenuSubButton",
        type: "—",
        description: "Submenu indentado (1 nível)",
      },
      {
        name: "SidebarRail",
        type: "React.ComponentProps<'button'>",
        description: "Faixa fina na borda pra arrastar/clicar e alternar a sidebar",
      },
      {
        name: "SidebarInput / SidebarSeparator",
        type: "—",
        description: "Input de busca (reaproveita <Input> CN) e separador",
      },
      {
        name: "useSidebar",
        type: "() => SidebarContextValue",
        description: "Hook pra ler/controlar o estado (state, open, isMobile, toggleSidebar, ...)",
      },
    ],
  },
  {
    name: "scroll-reveal",
    title: "Scroll Reveal",
    group: "layout",
    description: "Animate children into view on scroll with fade, slide or zoom, once or repeat.",
    filePath: "src/components/ui/cn/scroll-reveal/ScrollReveal.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Conteúdo a animar",
      },
      {
        name: "animation",
        type: "'fade' | 'slide-up' | 'slide-left' | 'slide-right' | 'zoom'",
        default: "'fade'",
        description: "Tipo de animação",
      },
      {
        name: "duration",
        type: "number",
        default: "600",
        description: "Duração da animação em ms",
      },
      {
        name: "delay",
        type: "number",
        default: "0",
        description: "Delay antes de iniciar a animação em ms",
      },
      {
        name: "threshold",
        type: "number",
        default: "0.1",
        description: "Fração visível do elemento para disparar (0 a 1)",
      },
      {
        name: "once",
        type: "boolean",
        default: "true",
        description: "Anima apenas uma vez ao entrar na viewport",
      },
    ],
  },
  {
    name: "mini-map",
    title: "Mini Map",
    group: "layout",
    description: "Fixed page mini-map with section dots and active highlight for long-scrolling pages.",
    filePath: "src/components/ui/cn/mini-map/MiniMap.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "sections",
        type: "MiniMapSection[]",
        required: true,
        description: "Seções: { id, label }",
      },
      {
        name: "activeId",
        type: "string",
        default: "undefined",
        description: "ID da seção ativa (controlled)",
      },
      {
        name: "onNavigate",
        type: "(id: string) => void",
        default: "undefined",
        description: "Callback ao clicar em uma seção",
      },
      {
        name: "position",
        type: "'left' | 'right'",
        default: "'right'",
        description: "Lado da tela onde o mini-map aparece",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro nav raiz",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro nav raiz",
      },
    ],
  },
  {
    name: "time-picker",
    title: "Time Picker",
    group: "inputs",
    description: "Dropdown time picker with 12/24h format and configurable minute step.",
    filePath: "src/components/ui/cn/time-picker/TimePicker.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "value",
        type: "TimeValue",
        default: "undefined",
        description: "Hora selecionada (controlled): { hours, minutes, period? }",
      },
      {
        name: "defaultValue",
        type: "TimeValue",
        default: "undefined",
        description: "Hora inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: TimeValue) => void",
        default: "undefined",
        description: "Callback quando a hora muda",
      },
      {
        name: "format",
        type: "'12' | '24'",
        default: "'24'",
        description: "Formato de 12 ou 24 horas",
      },
      {
        name: "minuteStep",
        type: "number",
        default: "5",
        description: "Incremento dos minutos (ex: 5, 15, 30)",
      },
      {
        name: "placeholder",
        type: "string",
        default: "'Select time'",
        description: "Texto placeholder",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o campo",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "step-form",
    title: "Step Form",
    group: "inputs",
    description: "Multi-step wizard form with step indicator, back/next navigation and per-step validation.",
    filePath: "src/components/ui/cn/step-form/StepForm.tsx",
    peerDeps: ["@/lib/utils", "@/components/ui/cn/button"],
    props: [
      {
        name: "steps",
        type: "StepFormStep[]",
        required: true,
        description: "Definição dos passos: { id, title, description?, content, validate? }",
      },
      {
        name: "onComplete",
        type: "(stepId: string) => void",
        default: "undefined",
        description: "Callback quando o último passo é concluído",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container raiz",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container raiz",
      },
    ],
  },
  {
    name: "currency-input",
    title: "Currency Input",
    group: "inputs",
    description: "Numeric input with currency symbol, locale formatting, min/max validation and sizes.",
    filePath: "src/components/ui/cn/currency-input/CurrencyInput.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "value",
        type: "number",
        default: "undefined",
        description: "Valor numérico (controlled)",
      },
      {
        name: "onChange",
        type: "(value: number) => void",
        default: "undefined",
        description: "Callback quando o valor muda",
      },
      {
        name: "currency",
        type: "string",
        default: "'USD'",
        description: "Código ISO da moeda (ex: 'BRL', 'EUR')",
      },
      {
        name: "locale",
        type: "string",
        default: "'en-US'",
        description: "Locale para formatação do símbolo",
      },
      {
        name: "placeholder",
        type: "string",
        default: "'0.00'",
        description: "Texto placeholder",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do input",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o campo",
      },
      {
        name: "min",
        type: "number",
        default: "undefined",
        description: "Valor mínimo permitido",
      },
      {
        name: "max",
        type: "number",
        default: "undefined",
        description: "Valor máximo permitido",
      },
    ],
  },
  {
    name: "pricing-toggle",
    title: "Pricing Toggle",
    group: "inputs",
    description: "Monthly/yearly billing toggle with savings badge and animated indicator.",
    filePath: "src/components/ui/cn/pricing-toggle/PricingToggle.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "value",
        type: "'monthly' | 'yearly'",
        default: "undefined",
        description: "Período selecionado (controlled)",
      },
      {
        name: "defaultValue",
        type: "'monthly' | 'yearly'",
        default: "'monthly'",
        description: "Período inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(period: 'monthly' | 'yearly') => void",
        default: "undefined",
        description: "Callback quando o período muda",
      },
      {
        name: "monthlyLabel",
        type: "string",
        default: "'Monthly'",
        description: "Texto do label mensal",
      },
      {
        name: "yearlyLabel",
        type: "string",
        default: "'Yearly'",
        description: "Texto do label anual",
      },
      {
        name: "savingsLabel",
        type: "string",
        default: "undefined",
        description: "Badge de economia no período anual (ex: 'Save 20%')",
      },
    ],
  },
  {
    name: "otp-input",
    title: "OTP Input",
    group: "inputs",
    description: "One-time password input with individual digit cells, 3 variants, mask and completion callback.",
    filePath: "src/components/ui/cn/otp-input/OtpInput.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "length",
        type: "number",
        default: "6",
        description: "Número de dígitos/células",
      },
      {
        name: "value",
        type: "string",
        default: "undefined",
        description: "Valor atual (controlled)",
      },
      {
        name: "defaultValue",
        type: "string",
        default: "''",
        description: "Valor inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        default: "undefined",
        description: "Callback quando o valor muda",
      },
      {
        name: "onComplete",
        type: "(value: string) => void",
        default: "undefined",
        description: "Callback quando todas as células estão preenchidas",
      },
      {
        name: "variant",
        type: "'outline' | 'filled' | 'underline'",
        default: "'outline'",
        description: "Estilo visual das células",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho das células",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o input",
      },
      {
        name: "invalid",
        type: "boolean",
        default: "false",
        description: "Exibe estado de erro",
      },
      {
        name: "mask",
        type: "boolean",
        default: "false",
        description: "Mascara os dígitos (tipo senha)",
      },
    ],
  },
  {
    name: "phone-input",
    title: "Phone Input",
    group: "inputs",
    description: "International phone number input with country code selector and flag icons.",
    filePath: "src/components/ui/cn/phone-input/PhoneInput.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "value",
        type: "string",
        default: "undefined",
        description: "Número completo com código do país (controlled)",
      },
      {
        name: "defaultValue",
        type: "string",
        default: "undefined",
        description: "Número inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        default: "undefined",
        description: "Callback quando o número muda",
      },
      {
        name: "placeholder",
        type: "string",
        default: "undefined",
        description: "Texto placeholder do campo numérico",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do input",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o campo",
      },
      {
        name: "defaultCountry",
        type: "string",
        default: "'US'",
        description: "Código ISO do país padrão (ex: 'BR')",
      },
    ],
  },
  {
    name: "number-pad",
    title: "Number Pad",
    group: "inputs",
    description: "PIN/passcode keypad with masked display, max-length, completion callback and backspace.",
    filePath: "src/components/ui/cn/number-pad/NumberPad.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "value",
        type: "string",
        default: "undefined",
        description: "Valor atual (controlled)",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        default: "undefined",
        description: "Callback quando o valor muda",
      },
      {
        name: "maxLength",
        type: "number",
        default: "4",
        description: "Comprimento máximo do PIN",
      },
      {
        name: "showValue",
        type: "boolean",
        default: "true",
        description: "Exibe indicadores de dígito na parte superior",
      },
      {
        name: "masked",
        type: "boolean",
        default: "true",
        description: "Exibe pontos em vez de dígitos",
      },
      {
        name: "onComplete",
        type: "(value: string) => void",
        default: "undefined",
        description: "Callback quando maxLength é atingido",
      },
      {
        name: "onClear",
        type: "() => void",
        default: "undefined",
        description: "Callback quando o campo é esvaziado",
      },
    ],
  },
  {
    name: "newsletter-form",
    title: "Newsletter Form",
    group: "inputs",
    description: "Email subscription form in card, inline or minimal variant with validation.",
    filePath: "src/components/ui/cn/newsletter-form/NewsletterForm.tsx",
    props: [
      { name: "title", type: "string", description: "Título do formulário" },
      { name: "description", type: "string", description: "Descrição/subtítulo" },
      { name: "placeholder", type: "string", default: "'Seu e-mail'", description: "Placeholder do campo de email" },
      { name: "ctaLabel", type: "string", default: "'Inscrever'", description: "Texto do botão de envio" },
      {
        name: "onSubmit",
        type: "(email: string) => void | Promise<void>",
        description: "Callback ao enviar o formulário",
      },
      {
        name: "variant",
        type: "'card' | 'inline' | 'minimal'",
        default: "'card'",
        description: "Layout do formulário",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "feedback-widget",
    title: "Feedback Widget",
    group: "feedback",
    description: "Inline feedback card with NPS, star and emoji rating modes, optional comment field.",
    filePath: "src/components/ui/cn/feedback-widget/FeedbackWidget.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    props: [
      {
        name: "type",
        type: "'nps' | 'stars' | 'emoji'",
        default: "'stars'",
        description: "Tipo de escala de avaliação",
      },
      {
        name: "title",
        type: "string",
        default: "undefined",
        description: "Pergunta ou título do widget",
      },
      {
        name: "placeholder",
        type: "string",
        default: "undefined",
        description: "Placeholder do campo de comentário",
      },
      {
        name: "onSubmit",
        type: "(score: number, comment: string) => void",
        default: "undefined",
        description: "Callback com pontuação e comentário ao enviar",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro card",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro card",
      },
    ],
  },
  {
    name: "countdown-timer",
    title: "Countdown Timer",
    group: "feedback",
    description: "Countdown to a target date or from N seconds, with optional days, labels and complete callback.",
    filePath: "src/components/ui/cn/countdown-timer/CountdownTimer.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "targetDate",
        type: "Date | string",
        default: "undefined",
        description: "Data/hora alvo (ISO string ou Date). Use targetDate OU seconds",
      },
      {
        name: "seconds",
        type: "number",
        default: "undefined",
        description: "Segundos para contar regressivamente a partir de agora",
      },
      {
        name: "showDays",
        type: "boolean",
        default: "true",
        description: "Exibe unidade de dias",
      },
      {
        name: "showLabels",
        type: "boolean",
        default: "true",
        description: "Exibe rótulos (Horas, Min, Seg) abaixo dos números",
      },
      {
        name: "separator",
        type: "string",
        default: "':'",
        description: "Caractere separador entre as unidades",
      },
      {
        name: "onComplete",
        type: "() => void",
        default: "undefined",
        description: "Callback quando o contador chega a zero",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro wrapper",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro wrapper",
      },
    ],
  },
  {
    name: "toast",
    title: "Toast",
    group: "feedback",
    description: "Portal toast notifications via context hook, 5 intents, 2 variants, configurable placement.",
    filePath: "src/components/ui/cn/toast/Toast.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Conteúdo envolvido pelo ToastProvider",
      },
      {
        name: "placement",
        type: "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'",
        default: "'bottom-right'",
        description: "Posição das notificações na tela",
      },
      {
        name: "maxToasts",
        type: "number",
        default: "5",
        description: "Número máximo de toasts simultâneos",
      },
    ],
  },
  {
    name: "confirm-button",
    title: "Confirm Button",
    group: "feedback",
    description: "Button with double-click or hold-to-confirm interaction to prevent accidental actions.",
    filePath: "src/components/ui/cn/confirm-button/ConfirmButton.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Conteúdo do botão",
      },
      {
        name: "onConfirm",
        type: "() => void",
        required: true,
        description: "Callback após a confirmação",
      },
      {
        name: "mode",
        type: "'doubleclick' | 'hold'",
        default: "'doubleclick'",
        description: "Modo de confirmação",
      },
      {
        name: "confirmLabel",
        type: "string",
        default: "undefined",
        description: "Texto durante o estado de confirmação pendente",
      },
      {
        name: "holdDuration",
        type: "number",
        default: "1500",
        description: "Duração do hold em ms (modo hold)",
      },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'danger' | 'success' | 'warning'",
        default: "'primary'",
        description: "Cor do botão",
      },
      {
        name: "variant",
        type: "'solid' | 'outline' | 'soft'",
        default: "'solid'",
        description: "Estilo visual do botão",
      },
      {
        name: "resetDelay",
        type: "number",
        default: "2000",
        description: "Ms para resetar o estado de confirmação pendente",
      },
    ],
  },
  {
    name: "stopwatch",
    title: "Stopwatch",
    group: "feedback",
    description: "Stopwatch with start/stop/reset, lap tracking, lap count limit and time display.",
    filePath: "src/components/ui/cn/stopwatch/Stopwatch.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "initialTime",
        type: "number",
        default: "0",
        description: "Tempo inicial em ms",
      },
      {
        name: "onLap",
        type: "(lap: Lap) => void",
        default: "undefined",
        description: "Callback quando um lap é registrado",
      },
      {
        name: "showLaps",
        type: "boolean",
        default: "true",
        description: "Exibe histórico de laps",
      },
      {
        name: "maxLaps",
        type: "number",
        default: "20",
        description: "Número máximo de laps",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container raiz",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container raiz",
      },
    ],
  },
  {
    name: "progress-ring",
    title: "Progress Ring",
    group: "feedback",
    description: "Circular progress ring with 6 intents, label slot, value display and configurable stroke.",
    filePath: "src/components/ui/cn/progress-ring/ProgressRing.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "value",
        type: "number",
        required: true,
        description: "Valor atual (0 a max)",
      },
      {
        name: "max",
        type: "number",
        default: "100",
        description: "Valor máximo",
      },
      {
        name: "size",
        type: "number",
        default: "80",
        description: "Diâmetro do anel em px",
      },
      {
        name: "stroke",
        type: "number",
        default: "8",
        description: "Espessura do anel em px",
      },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'",
        default: "'primary'",
        description: "Cor do arco via token de intent",
      },
      {
        name: "label",
        type: "ReactNode",
        default: "undefined",
        description: "Conteúdo exibido no centro do anel",
      },
      {
        name: "showValue",
        type: "boolean",
        default: "true",
        description: "Exibe percentual no centro quando label não é fornecido",
      },
    ],
  },
  {
    name: "log-viewer",
    title: "Log Viewer",
    group: "feedback",
    description: "Scrollable log stream with level badges, search, timestamps, auto-scroll and empty state.",
    filePath: "src/components/ui/cn/log-viewer/LogViewer.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "entries",
        type: "LogEntry[]",
        required: true,
        description: "Lista de logs: { level, message, timestamp?, meta? }",
      },
      {
        name: "maxHeight",
        type: "number | string",
        default: "360",
        description: "Altura máxima do contêiner",
      },
      {
        name: "searchable",
        type: "boolean",
        default: "true",
        description: "Exibe campo de busca",
      },
      {
        name: "showTimestamps",
        type: "boolean",
        default: "true",
        description: "Exibe timestamps",
      },
      {
        name: "showLevelBadge",
        type: "boolean",
        default: "true",
        description: "Exibe badge de nível (INFO, WARN, ERROR…)",
      },
      {
        name: "autoScroll",
        type: "boolean",
        default: "true",
        description: "Rola automaticamente para o último log",
      },
      {
        name: "emptyMessage",
        type: "string",
        default: "'No log entries.'",
        description: "Mensagem exibida quando não há logs",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container",
      },
    ],
  },
  {
    name: "macbook-scroll",
    title: "Macbook Scroll",
    group: "display",
    description: "Laptop mockup whose lid opens and screen scales as the page scrolls — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/macbook-scroll/MacbookScroll.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["mockup de notebook", "laptop mockup", "aceternity", "hero de produto", "scroll 3d"],
    props: [
      { name: "src", type: "string", required: true, description: "Imagem/screenshot exibida na tela do notebook" },
      {
        name: "showGradient",
        type: "boolean",
        default: "true",
        description: "Fade do rodapé da tela sobre o fundo da página (usa bg-canvas)",
      },
      {
        name: "title",
        type: "string | React.ReactNode",
        default: "undefined",
        description: "Texto acima do notebook, desaparece conforme rola",
      },
      {
        name: "badge",
        type: "React.ReactNode",
        default: "undefined",
        description: "Selo no canto da base do notebook",
      },
      {
        name: "closedLidBadge",
        type: "React.ReactNode",
        default: "undefined",
        description: "Conteúdo na tela fechada antes do scroll começar (default: um ponto discreto)",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "webcam-pixel-grid",
    title: "Webcam Pixel Grid",
    group: "backgrounds",
    description:
      "Live webcam feed rendered as a grid of pixel columns whose elevation reacts to brightness and device motion — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/webcam-pixel-grid/WebcamPixelGrid.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["webcam", "pixel art", "efeito de câmera", "aceternity", "grid 3d"],
    props: [
      { name: "gridCols", type: "number", default: "40", description: "Colunas do grid" },
      { name: "gridRows", type: "number", default: "30", description: "Linhas do grid" },
      {
        name: "maxElevation",
        type: "number",
        default: "40",
        description: "Elevação 3D máxima (px) por brilho do pixel",
      },
      {
        name: "motionSensitivity",
        type: "number",
        default: "1",
        description: "Multiplicador de resposta ao movimento do dispositivo",
      },
      {
        name: "elevationSmoothing",
        type: "number",
        default: "0.15",
        description: "Suavização (lerp) da elevação entre frames",
      },
      {
        name: "colorMode",
        type: "'source' | 'monochrome'",
        default: "'source'",
        description: "Cor original da webcam ou tom único",
      },
      {
        name: "monochromeColor",
        type: "string",
        default: "'var(--ks-patina)'",
        description: "Cor usada quando colorMode='monochrome'",
      },
      { name: "backgroundColor", type: "string", default: "undefined", description: "Cor de fundo do canvas" },
      { name: "mirror", type: "boolean", default: "true", description: "Espelha o feed horizontalmente" },
      { name: "gapRatio", type: "number", default: "0.1", description: "Proporção de espaço entre colunas do grid" },
      { name: "invertColors", type: "boolean", default: "false", description: "Inverte as cores captadas" },
      { name: "darken", type: "number", default: "0", description: "Escurece o feed (0 a 1)" },
      { name: "borderColor", type: "string", default: "undefined", description: "Cor da borda de cada pixel" },
      { name: "borderOpacity", type: "number", default: "0.15", description: "Opacidade da borda de cada pixel" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      {
        name: "onWebcamError",
        type: "(error: Error) => void",
        default: "undefined",
        description: "Chamado se a permissão de câmera falhar",
      },
      {
        name: "onWebcamReady",
        type: "() => void",
        default: "undefined",
        description: "Chamado quando o stream inicia com sucesso",
      },
    ],
  },
  {
    name: "images-badge",
    title: "Images Badge",
    group: "display",
    description: "Rounded badge with an overlapping avatar stack and label — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/images-badge/ImagesBadge.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["badge de avatares", "avatar stack", "aceternity", "selo de equipe"],
    props: [
      { name: "text", type: "string", required: true, description: "Texto ao lado da pilha de avatares" },
      {
        name: "images",
        type: "string[]",
        required: true,
        description: "URLs dos avatares (até 3, o excedente é descartado)",
      },
      { name: "href", type: "string", default: "undefined", description: "Torna o badge um link" },
      { name: "target", type: "string", default: "undefined", description: "target do link, quando href é informado" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "stars-background",
    title: "Stars Background",
    group: "backgrounds",
    description: "Twinkling star field background rendered on canvas — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/stars-background/StarsBackground.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["fundo de estrelas", "star field", "aceternity", "background decorativo"],
    props: [
      { name: "starDensity", type: "number", default: "0.00015", description: "Estrelas por pixel² de área" },
      {
        name: "allStarsTwinkle",
        type: "boolean",
        default: "true",
        description: "Se todas as estrelas cintilam (ou só uma fração)",
      },
      {
        name: "twinkleProbability",
        type: "number",
        default: "0.7",
        description: "Chance de uma estrela cintilar quando allStarsTwinkle=false",
      },
      { name: "minTwinkleSpeed", type: "number", default: "0.5", description: "Velocidade mínima de cintilação (s)" },
      { name: "maxTwinkleSpeed", type: "number", default: "1", description: "Velocidade máxima de cintilação (s)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "shooting-stars",
    title: "Shooting Stars",
    group: "backgrounds",
    description: "Streaking meteor animation on an SVG canvas, container-relative — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/shooting-stars/ShootingStars.tsx",
    peerDeps: ["@/lib/utils"],
    absorbs: ["meteors"],
    keywords: [
      "estrela cadente",
      "meteoro",
      "shooting star",
      "aceternity",
      "background decorativo",
      "meteors",
      "chuva de meteoros",
      "meteor shower",
    ],
    props: [
      { name: "minSpeed", type: "number", default: "10", description: "Velocidade mínima do meteoro" },
      { name: "maxSpeed", type: "number", default: "30", description: "Velocidade máxima do meteoro" },
      { name: "minDelay", type: "number", default: "1200", description: "Menor intervalo (ms) entre meteoros" },
      { name: "maxDelay", type: "number", default: "4200", description: "Maior intervalo (ms) entre meteoros" },
      { name: "starColor", type: "string", default: "'var(--ks-text)'", description: "Cor da cabeça do meteoro" },
      { name: "trailColor", type: "string", default: "'var(--ks-patina)'", description: "Cor do rastro" },
      { name: "starWidth", type: "number", default: "10", description: "Espessura da cabeça" },
      { name: "starHeight", type: "number", default: "1", description: "Altura da cabeça" },
      {
        name: "count",
        type: "number",
        default: "1",
        description:
          "Quantas estrelas simultâneas (>1 = efeito 'chuva de meteoros', absorve o componente meteors da Aceternity UI)",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "background-boxes",
    title: "Background Boxes",
    group: "backgrounds",
    description:
      "Skewed isometric grid of boxes that light up a random accent color on hover — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/background-boxes/BackgroundBoxes.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["grid isométrico", "boxes", "aceternity", "background decorativo"],
    props: [
      {
        name: "rows",
        type: "number",
        default: "30",
        description: "Linhas da grade (origem usava 150 — reduzido por performance)",
      },
      {
        name: "cols",
        type: "number",
        default: "20",
        description: "Colunas da grade (origem usava 100 — reduzido por performance)",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "background-beams",
    title: "Background Beams",
    group: "backgrounds",
    description: "Flowing animated gradient beams over a subtle static grid — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/background-beams/BackgroundBeams.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["feixes de luz", "beams", "aceternity", "background decorativo"],
    props: [{ name: "className", type: "string", description: "Classes CSS extras" }],
  },
  {
    name: "aurora-background",
    title: "Aurora Background",
    group: "backgrounds",
    description: "Flowing animated color bands reminiscent of an aurora, behind children — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/aurora-background/AuroraBackground.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["aurora boreal", "aurora", "aceternity", "background decorativo"],
    props: [
      { name: "children", type: "ReactNode", required: true, description: "Conteúdo sobre a aurora" },
      {
        name: "showRadialGradient",
        type: "boolean",
        default: "true",
        description: "Fade radial recortando a aurora pro canto superior direito",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "vortex",
    title: "Vortex",
    group: "backgrounds",
    description: "Simplex-noise-driven particle vortex with additive glow — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/vortex/Vortex.tsx",
    peerDeps: ["@/lib/utils", "motion", "simplex-noise"],
    keywords: ["vórtice", "partículas", "vortex", "aceternity", "background decorativo"],
    props: [
      { name: "children", type: "ReactNode", default: "undefined", description: "Conteúdo sobre o vórtice" },
      { name: "particleCount", type: "number", default: "700", description: "Quantidade de partículas" },
      {
        name: "rangeY",
        type: "number",
        default: "100",
        description: "Dispersão vertical do nascimento das partículas",
      },
      { name: "baseHue", type: "number", default: "220", description: "Matiz base (HSL) das partículas" },
      { name: "baseSpeed", type: "number", default: "0", description: "Velocidade base" },
      { name: "rangeSpeed", type: "number", default: "1.5", description: "Variação de velocidade" },
      { name: "baseRadius", type: "number", default: "1", description: "Raio base do traço" },
      { name: "rangeRadius", type: "number", default: "2", description: "Variação de raio" },
      { name: "backgroundColor", type: "string", default: "'#000000'", description: "Cor de fundo do canvas" },
      { name: "className", type: "string", description: "Classes do conteúdo" },
      { name: "containerClassName", type: "string", description: "Classes do container externo" },
    ],
  },
  {
    name: "background-gradient-animation",
    title: "Background Gradient Animation",
    group: "backgrounds",
    description:
      "5 animated radial gradient blobs blending together, with an optional pointer-following blob — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/background-gradient-animation/BackgroundGradientAnimation.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["gradiente animado", "blobs", "aceternity", "background decorativo"],
    props: [
      { name: "children", type: "ReactNode", default: "undefined", description: "Conteúdo sobre os blobs" },
      {
        name: "gradientBackgroundStart",
        type: "string",
        default: "'rgb(108, 0, 162)'",
        description: "Cor inicial do fundo",
      },
      { name: "gradientBackgroundEnd", type: "string", default: "'rgb(0, 17, 82)'", description: "Cor final do fundo" },
      {
        name: "firstColor",
        type: "string",
        default: "'18, 113, 255'",
        description: "Cor do 1º blob (rgb sem 'rgb()')",
      },
      { name: "secondColor", type: "string", default: "'221, 74, 255'", description: "Cor do 2º blob" },
      { name: "thirdColor", type: "string", default: "'100, 220, 255'", description: "Cor do 3º blob" },
      { name: "fourthColor", type: "string", default: "'200, 50, 50'", description: "Cor do 4º blob" },
      { name: "fifthColor", type: "string", default: "'180, 180, 50'", description: "Cor do 5º blob" },
      {
        name: "pointerColor",
        type: "string",
        default: "'140, 100, 255'",
        description: "Cor do blob que segue o cursor",
      },
      { name: "size", type: "string", default: "'80%'", description: "Tamanho de cada blob" },
      { name: "blendingValue", type: "string", default: "'hard-light'", description: "mix-blend-mode entre os blobs" },
      { name: "interactive", type: "boolean", default: "true", description: "Blob extra que segue o mouse" },
      { name: "className", type: "string", description: "Classes do conteúdo" },
      { name: "containerClassName", type: "string", description: "Classes do container externo" },
    ],
  },
  {
    name: "background-lines",
    title: "Background Lines",
    group: "backgrounds",
    description: "21 animated curved stroke lines running behind children — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/background-lines/BackgroundLines.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["linhas animadas", "traços", "aceternity", "background decorativo"],
    props: [
      { name: "children", type: "ReactNode", required: true, description: "Conteúdo sobre as linhas" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      {
        name: "svgOptions",
        type: "{ duration?: number }",
        default: "undefined",
        description: "Duração do ciclo de cada traço (s)",
      },
    ],
  },
  {
    name: "background-beams-with-collision",
    title: "Background Beams With Collision",
    group: "backgrounds",
    description:
      "Vertical beams falling and exploding into particles on collision with a floor — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/background-beams-with-collision/BackgroundBeamsWithCollision.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["colisão de feixes", "explosão", "aceternity", "background decorativo"],
    props: [
      { name: "children", type: "ReactNode", required: true, description: "Conteúdo sobre os feixes" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "background-ripple-effect",
    title: "Background Ripple Effect",
    group: "backgrounds",
    description: "Grid of cells that ripple outward from a clicked cell — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/background-ripple-effect/BackgroundRippleEffect.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["ripple", "ondulação", "grid clicável", "aceternity", "background decorativo"],
    props: [
      { name: "rows", type: "number", default: "8", description: "Linhas do grid" },
      { name: "cols", type: "number", default: "27", description: "Colunas do grid" },
      { name: "cellSize", type: "number", default: "56", description: "Tamanho de cada célula (px)" },
    ],
  },
  {
    name: "noise-background",
    title: "Noise Background",
    group: "backgrounds",
    description: "Card with 3 drifting radial gradients under a static noise texture — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/noise-background/NoiseBackground.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["ruído", "noise", "grão", "aceternity", "background decorativo"],
    props: [
      { name: "children", type: "ReactNode", default: "undefined", description: "Conteúdo sobre o efeito" },
      {
        name: "gradientColors",
        type: "string[]",
        default: "3 cores rosa/azul/laranja",
        description: "Cores dos 3 gradientes flutuantes",
      },
      { name: "noiseIntensity", type: "number", default: "0.2", description: "Opacidade da textura de ruído" },
      { name: "speed", type: "number", default: "0.1", description: "Velocidade do drift dos gradientes" },
      { name: "backdropBlur", type: "boolean", default: "false", description: "Aplica blur extra por cima" },
      { name: "animating", type: "boolean", default: "true", description: "Liga/desliga a animação de drift" },
      { name: "className", type: "string", description: "Classes do conteúdo" },
      { name: "containerClassName", type: "string", description: "Classes do container externo" },
    ],
  },
  {
    name: "dotted-glow-background",
    title: "Dotted Glow Background",
    group: "backgrounds",
    description:
      "Grid of dots glowing and dimming independently, with theme-aware color resolution — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/dotted-glow-background/DottedGlowBackground.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["pontos brilhantes", "dotted", "glow", "aceternity", "background decorativo"],
    props: [
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "gap", type: "number", default: "12", description: "Distância entre pontos (px)" },
      { name: "radius", type: "number", default: "2", description: "Raio de cada ponto (px)" },
      { name: "color", type: "string", default: "'var(--ks-text)'", description: "Cor do ponto (aceita var(--...))" },
      {
        name: "glowColor",
        type: "string",
        default: "'var(--ks-patina)'",
        description: "Cor do glow no pico de brilho",
      },
      { name: "opacity", type: "number", default: "0.6", description: "Opacidade geral da camada" },
      { name: "backgroundOpacity", type: "number", default: "0", description: "Fade radial de fundo" },
      { name: "speedMin", type: "number", default: "0.4", description: "Velocidade mínima de pulsação" },
      { name: "speedMax", type: "number", default: "1.3", description: "Velocidade máxima de pulsação" },
      { name: "speedScale", type: "number", default: "1", description: "Multiplicador global de velocidade" },
    ],
  },
  {
    name: "glowing-stars-card",
    title: "Glowing Stars Card",
    group: "display",
    description:
      "Always-dark card with a matrix of twinkling stars that all glow together on hover — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/glowing-stars-card/GlowingStarsCard.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["estrelas piscando", "constelação", "card ilustrativo", "aceternity"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        default: "undefined",
        description: "Conteúdo abaixo da ilustração (ex.: GlowingStarsTitle/Description)",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "light-beam",
    title: "Light Beam",
    group: "backgrounds",
    description:
      "Decorative fading light beam ellipse for hero backdrops — adapted from Aceternity UI (origin named 'Spotlight').",
    filePath: "src/components/ui/cn/light-beam/LightBeam.tsx",
    peerDeps: ["@/lib/utils", "motion", "@/lib/motion"],
    keywords: ["feixe de luz", "spotlight estático", "aceternity", "hero backdrop"],
    props: [
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "fill", type: "string", default: "'var(--ks-patina)'", description: "Cor do feixe" },
    ],
  },
  {
    name: "keyboard",
    title: "Keyboard",
    group: "display",
    description:
      "Fully interactive on-screen QWERTY keyboard with real key-press animation and optional sound — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/keyboard/Keyboard.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["teclado virtual", "keyboard", "aceternity", "hero interativo"],
    props: [
      {
        name: "enableSound",
        type: "boolean",
        default: "false",
        description: "Toca som de tecla (precisa de /sounds/sound.ogg no projeto consumidor)",
      },
      {
        name: "showPreview",
        type: "boolean",
        default: "true",
        description: "Mostra a prévia de texto digitado acima do teclado",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "terminal-typewriter",
    title: "Terminal Typewriter",
    group: "display",
    description:
      "Terminal window that types out real bash commands and colorized output character by character — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/terminal-typewriter/TerminalTypewriter.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["terminal", "typewriter", "digitação", "bash", "aceternity"],
    props: [
      { name: "commands", type: "string[]", required: true, description: "Comandos digitados em sequência" },
      {
        name: "outputs",
        type: "Record<number, string[]>",
        default: "{}",
        description: "Linhas de saída por índice de comando",
      },
      { name: "username", type: "string", default: "'guest@kikito'", description: "Prefixo do prompt" },
      { name: "typingSpeed", type: "number", default: "50", description: "Velocidade de digitação (ms por caractere)" },
      {
        name: "delayBetweenCommands",
        type: "number",
        default: "800",
        description: "Pausa (ms) entre um comando e o próximo",
      },
      {
        name: "initialDelay",
        type: "number",
        default: "500",
        description: "Espera (ms) antes do primeiro comando, só dispara ao entrar em viewport",
      },
      {
        name: "enableSound",
        type: "boolean",
        default: "false",
        description: "Toca som de tecla (precisa de /sounds/sound.ogg no projeto consumidor)",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "card-hover-effect",
    title: "Card Hover Effect",
    group: "display",
    description:
      "Grid of link cards with a soft highlight background that morphs between cards on hover — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/card-hover-effect/CardHoverEffect.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["hover card", "grid de links", "aceternity", "destaque animado"],
    props: [
      {
        name: "items",
        type: "{ title: string; description: string; link: string }[]",
        required: true,
        description: "Cards a exibir",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "focus-cards",
    title: "Focus Cards",
    group: "display",
    description: "Image card grid that dims siblings and highlights the hovered card — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/focus-cards/FocusCards.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["galeria de imagens", "focus", "aceternity", "grid de fotos"],
    props: [
      { name: "cards", type: "{ title: string; src: string }[]", required: true, description: "Imagens a exibir" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "animated-tooltip",
    title: "Animated Tooltip",
    group: "display",
    description:
      "Overlapping avatar cluster whose tooltip tilts and slides with spring physics following the cursor — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/animated-tooltip/AnimatedTooltip.tsx",
    peerDeps: ["motion"],
    keywords: ["tooltip animado", "avatar group", "aceternity", "spring physics"],
    props: [
      {
        name: "items",
        type: "{ id: number; name: string; designation: string; image: string }[]",
        required: true,
        description: "Pessoas a exibir",
      },
    ],
  },
  {
    name: "link-preview",
    title: "Link Preview",
    group: "overlays",
    description:
      "Inline link that reveals a screenshot preview card on hover, powered by the Tooltip card variant — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/link-preview/LinkPreview.tsx",
    peerDeps: ["@/lib/utils", "@/components/ui/cn/tooltip"],
    keywords: ["preview de link", "unfurl", "aceternity", "hover card"],
    props: [
      { name: "children", type: "ReactNode", required: true, description: "Texto/elemento do link" },
      { name: "url", type: "string", required: true, description: "URL de destino e alvo do screenshot" },
      { name: "className", type: "string", description: "Classes CSS extras do link" },
      { name: "width", type: "number", default: "200", description: "Largura do preview (px)" },
      { name: "height", type: "number", default: "125", description: "Altura do preview (px)" },
      {
        name: "isStatic",
        type: "boolean",
        default: "false",
        description: "Pula a chamada à api.microlink.io e usa imageSrc como preview fixo",
      },
      { name: "imageSrc", type: "string", default: "undefined", description: "Obrigatório quando isStatic=true" },
    ],
  },
  {
    name: "following-pointer",
    title: "Following Pointer",
    group: "display",
    description:
      "Hides the real cursor inside an area and draws a custom pointer with a name bubble following the mouse — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/following-pointer/FollowingPointer.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["cursor customizado", "pointer", "aceternity", "hover interativo"],
    props: [
      { name: "children", type: "ReactNode", required: true, description: "Área onde o cursor customizado atua" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      {
        name: "title",
        type: "ReactNode",
        default: "'Kikito'",
        description: "Texto exibido na bolha ao lado do cursor",
      },
    ],
  },
  {
    name: "pointer-highlight",
    title: "Pointer Highlight",
    group: "display",
    description:
      "Draws an animated rectangle outline with a pointer icon around inline content, for text emphasis — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/pointer-highlight/PointerHighlight.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["destaque de texto", "callout", "aceternity", "ênfase animada"],
    props: [
      { name: "children", type: "ReactNode", required: true, description: "Conteúdo a destacar" },
      { name: "rectangleClassName", type: "string", description: "Classes do retângulo animado" },
      { name: "pointerClassName", type: "string", description: "Classes do ícone de ponteiro" },
      { name: "containerClassName", type: "string", description: "Classes do container externo" },
    ],
  },
  {
    name: "multi-step-loader",
    title: "Multi Step Loader",
    group: "feedback",
    description:
      "Full-screen overlay showing a sequence of loading steps advancing automatically or via `loading` — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/multi-step-loader/MultiStepLoader.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["loading overlay", "step loader", "aceternity", "tela de carregamento"],
    props: [
      {
        name: "loadingStates",
        type: "{ text: string }[]",
        required: true,
        description: "Etapas exibidas em sequência",
      },
      { name: "loading", type: "boolean", default: "false", description: "Controla se o overlay está visível" },
      { name: "duration", type: "number", default: "2000", description: "Tempo (ms) entre cada etapa" },
      { name: "loop", type: "boolean", default: "true", description: "Volta pra primeira etapa ao chegar na última" },
    ],
  },
  {
    name: "expandable-card",
    title: "Expandable Card List",
    group: "overlays",
    description:
      "List of cards that morph via shared layout animation into a full-screen detail card on click — adapted from Aceternity UI.",
    filePath: "src/components/ui/cn/expandable-card/ExpandableCardList.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["card expansível", "layout morph", "aceternity", "modal animado"],
    props: [
      {
        name: "items",
        type: "{ title: string; description: string; src: string; ctaText?: string; ctaLink?: string; content: ReactNode | (() => ReactNode) }[]",
        required: true,
        description: "Cards da lista",
      },
      { name: "className", type: "string", description: "Classes CSS extras da lista" },
    ],
  },
  {
    name: "magnetic-button",
    title: "Magnetic Button",
    group: "feedback",
    description: "Button with magnetic cursor attraction effect, configurable strength and radius.",
    filePath: "src/components/ui/cn/magnetic-button/MagneticButton.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Conteúdo do botão",
      },
      {
        name: "strength",
        type: "number",
        default: "0.4",
        description: "Intensidade do efeito magnético (0 a 1)",
      },
      {
        name: "radius",
        type: "number",
        default: "150",
        description: "Raio de atração em px",
      },
      {
        name: "onClick",
        type: "() => void",
        default: "undefined",
        description: "Callback ao clicar",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desativa o efeito e o botão",
      },
    ],
  },
  {
    name: "confetti-button",
    title: "Confetti Button",
    group: "feedback",
    description: "Button that triggers a confetti particle burst on click, with intent and size.",
    filePath: "src/components/ui/cn/confetti-button/ConfettiButton.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Conteúdo do botão",
      },
      {
        name: "onClick",
        type: "() => void",
        default: "undefined",
        description: "Callback adicional ao clicar",
      },
      {
        name: "particleCount",
        type: "number",
        default: "60",
        description: "Número de partículas de confetti",
      },
      {
        name: "spread",
        type: "number",
        default: "70",
        description: "Ângulo de dispersão das partículas",
      },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'danger' | 'success' | 'warning'",
        default: "'primary'",
        description: "Cor do botão",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do botão",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o botão",
      },
    ],
  },
  {
    name: "command",
    title: "Command",
    group: "overlays",
    description:
      "Command palette with search, grouped items, shortcuts and keybinding — palette/bar/spotlight variants.",
    filePath: "src/components/ui/cn/command/Command.tsx",
    peerDeps: ["@/lib/utils"],
    absorbs: ["command-bar", "spotlight-search"],
    keywords: ["command bar", "command-bar", "spotlight", "spotlight-search", "palette", "search"],
    variants: [
      {
        prop: "variant",
        value: "bar",
        label: "Command bar",
        status: "stable",
        note: "Barra de comando inline — absorvido pelo Super (ex-CommandBar).",
        aliases: ["command bar", "command-bar"],
      },
      {
        prop: "variant",
        value: "spotlight",
        label: "Spotlight search",
        status: "stable",
        note: "Busca spotlight fullscreen — absorvido pelo Super (ex-SpotlightSearch).",
        aliases: ["spotlight", "spotlight-search", "spotlight search"],
      },
    ],
    props: [
      {
        name: "variant",
        type: "'palette' | 'bar' | 'spotlight'",
        default: "'palette'",
        description:
          "Família de renderização: palette (diálogo de paleta, usa groups), bar (barra inline, absorve CommandBar) ou spotlight (busca fullscreen, absorve SpotlightSearch). bar/spotlight usam actions no lugar de groups.",
      },
      {
        name: "groups",
        type: "CommandGroup[]",
        required: true,
        description: "variant='palette': grupos de ações { heading?, items: CommandItem[] }",
      },
      {
        name: "actions",
        type: "CommandBarAction[] | SpotlightAction[]",
        default: "undefined",
        description: "variant='bar'|'spotlight': lista de ações (substitui groups)",
      },
      {
        name: "isOpen",
        type: "boolean",
        default: "undefined",
        description: "variant='spotlight': controla a visibilidade (controlado)",
      },
      {
        name: "onClose",
        type: "() => void",
        default: "undefined",
        description: "variant='spotlight': callback ao fechar",
      },
      {
        name: "maxResults",
        type: "number",
        default: "8",
        description: "variant='spotlight': número máximo de resultados exibidos",
      },
      {
        name: "placeholder",
        type: "string",
        default: "undefined",
        description: "Texto placeholder do campo de busca",
      },
      {
        name: "open",
        type: "boolean",
        default: "undefined",
        description: "Estado de abertura (controlled)",
      },
      {
        name: "defaultOpen",
        type: "boolean",
        default: "false",
        description: "Estado inicial (uncontrolled)",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "undefined",
        description: "Callback quando abre/fecha",
      },
      {
        name: "keybinding",
        type: "string",
        default: "'⌘K'",
        description: "Atalho de teclado que abre o comando",
      },
      {
        name: "emptyMessage",
        type: "string",
        default: "undefined",
        description: "Mensagem quando não há resultados",
      },
    ],
  },
  {
    name: "context-menu",
    title: "Context Menu",
    group: "overlays",
    description: "Right-click context menu with grouped items, icons, shortcuts and danger state.",
    filePath: "src/components/ui/cn/context-menu/ContextMenu.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "groups",
        type: "ContextMenuGroup[]",
        required: true,
        description: "Grupos do menu: { label?, items: ContextMenuItem[] }",
      },
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Elemento alvo do clique direito",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras (aplicadas no wrapper do trigger)",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras (aplicados no wrapper do trigger)",
      },
    ],
  },
  {
    name: "spotlight-search",
    title: "Spotlight Search",
    group: "overlays",
    description: "Full-screen spotlight search with grouped actions, icons, shortcuts and keyboard nav.",
    filePath: "src/components/ui/cn/spotlight-search/SpotlightSearch.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "actions",
        type: "SpotlightAction[]",
        required: true,
        description: "Ações pesquisáveis: { id, label, description?, icon?, group?, shortcut?, onSelect }",
      },
      {
        name: "isOpen",
        type: "boolean",
        required: true,
        description: "Controla se o spotlight está aberto",
      },
      {
        name: "onClose",
        type: "() => void",
        required: true,
        description: "Callback para fechar",
      },
      {
        name: "placeholder",
        type: "string",
        default: "undefined",
        description: "Texto placeholder",
      },
      {
        name: "maxResults",
        type: "number",
        default: "undefined",
        description: "Limite de resultados exibidos",
      },
    ],
  },
  {
    name: "command-bar",
    title: "Command Bar",
    group: "overlays",
    description: "Inline command search bar with grouped actions and keyboard shortcut hints.",
    filePath: "src/components/ui/cn/command-bar/CommandBar.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "actions",
        type: "CommandBarAction[]",
        required: true,
        description: "Ações: { id, label, shortcut?, icon?, onSelect?, group? }",
      },
      {
        name: "placeholder",
        type: "string",
        default: "undefined",
        description: "Texto placeholder do campo de busca",
      },
    ],
  },
  {
    name: "quick-actions",
    title: "Quick Actions",
    group: "overlays",
    // era "radial or linear" — não existe layout radial implementado, só expansão
    // linear (flex) nas 4 direções de `placement`
    description: "Floating action menu that expands to linear buttons on trigger click.",
    filePath: "src/components/ui/cn/quick-actions/QuickActions.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "actions",
        type: "QuickAction[]",
        required: true,
        description: "Ações: { id, icon, label, onClick?, intent? }",
      },
      {
        name: "triggerIcon",
        type: "ReactNode",
        default: "'+'",
        description: "Ícone do botão que expande as ações",
      },
      {
        name: "placement",
        type: "'top' | 'bottom' | 'left' | 'right'",
        default: "'top'",
        description: "Direção de expansão das ações",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container raiz",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container raiz",
      },
    ],
  },
  {
    name: "particle-field",
    title: "Particle Field",
    group: "display",
    description: "Canvas animation with floating particles and connecting lines network.",
    filePath: "src/components/ui/cn/particle-field/ParticleField.tsx",
    props: [
      { name: "count", type: "number", default: "60", description: "Número de partículas" },
      { name: "color", type: "string", description: "Cor das partículas e linhas" },
      { name: "speed", type: "number", default: "1", description: "Velocidade de movimento" },
      { name: "size", type: "number", default: "2", description: "Raio de cada partícula (px)" },
      { name: "width", type: "number | string", default: "'100%'", description: "Largura do canvas" },
      { name: "height", type: "number | string", default: "400", description: "Altura do canvas" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "theme-selector",
    title: "Theme Selector",
    group: "display",
    description: "Color theme picker showing palette swatches with active selection indicator.",
    filePath: "src/components/ui/cn/theme-selector/ThemeSelector.tsx",
    props: [
      { name: "themes", type: "ThemeOption[]", required: true, description: "Array de opções { id, label, colors }" },
      { name: "value", type: "string", description: "ID do tema selecionado (controlado)" },
      { name: "defaultValue", type: "string", description: "ID do tema padrão (não-controlado)" },
      { name: "onChange", type: "(id: string) => void", description: "Callback ao selecionar um tema" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "credit-card",
    title: "Credit Card",
    group: "display",
    description: "3D flip card displaying number, holder name, expiry and CVV faces.",
    filePath: "src/components/ui/cn/credit-card/CreditCard.tsx",
    props: [
      { name: "number", type: "string", default: "''", description: "Número do cartão (mascarado)" },
      { name: "name", type: "string", default: "'CARD HOLDER'", description: "Nome do titular" },
      { name: "expiry", type: "string", default: "'MM/YY'", description: "Data de validade (MM/YY)" },
      { name: "cvv", type: "string", default: "'•••'", description: "Código de segurança" },
      {
        name: "brand",
        type: "'visa' | 'mastercard' | 'amex' | 'generic'",
        default: "'generic'",
        description: "Bandeira do cartão",
      },
      { name: "variant", type: "'dark' | 'light' | 'gradient'", default: "'dark'", description: "Estilo visual" },
      { name: "showBack", type: "boolean", default: "false", description: "Exibir o verso do cartão (CVV)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro wrapper" },
    ],
  },
  {
    name: "avatar-group",
    title: "Avatar Group",
    group: "display",
    description: "Overlapping avatar stack with initials, images and overflow counter.",
    filePath: "src/components/ui/cn/avatar-group/AvatarGroup.tsx",
    props: [
      { name: "avatars", type: "AvatarGroupItem[]", required: true, description: "Array de { src, name, alt }" },
      { name: "max", type: "number", default: "4", description: "Máximo de avatares visíveis" },
      { name: "size", type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: "Tamanho dos avatares" },
      { name: "overlap", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Sobreposição entre avatares" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "empty-state",
    title: "Empty State",
    group: "display",
    description: "Centered placeholder with icon, title, description and action button.",
    filePath: "src/components/ui/cn/empty-state/EmptyState.tsx",
    props: [
      { name: "icon", type: "React.ReactNode", description: "Ícone ou ilustração" },
      { name: "title", type: "string", required: true, description: "Título do estado vazio" },
      { name: "description", type: "string", description: "Descrição opcional" },
      { name: "action", type: "React.ReactNode", description: "Botão ou link de ação" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do componente" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "timeline",
    title: "Timeline",
    group: "display",
    description:
      "Vertical timeline with 5 statuses, 3 variants, timestamps, actions and scroll/scroll-progress/progress/activity modes.",
    filePath: "src/components/ui/cn/timeline/Timeline.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    absorbs: ["scroll-timeline", "timeline-progress", "activity-feed"],
    keywords: [
      "scroll timeline",
      "scroll-timeline",
      "timeline progress",
      "timeline-progress",
      "activity feed",
      "activity-feed",
      "feed",
      "aceternity",
      "scroll progress",
    ],
    variants: [
      {
        prop: "variant",
        value: "scroll",
        label: "Scroll timeline",
        status: "stable",
        note: "Layout alternado — absorvido pelo Super (ex-ScrollTimeline).",
        aliases: ["scroll timeline", "scroll-timeline"],
      },
      {
        prop: "variant",
        value: "progress",
        label: "Timeline progress",
        status: "stable",
        note: "Progresso de etapas — absorvido pelo Super (ex-TimelineProgress).",
        aliases: ["timeline progress", "timeline-progress"],
      },
      {
        prop: "variant",
        value: "activity",
        label: "Activity feed",
        status: "stable",
        note: "Feed de atividades — absorvido pelo Super (ex-ActivityFeed).",
        aliases: ["activity feed", "activity-feed", "feed"],
      },
      {
        prop: "variant",
        value: "scroll-progress",
        label: "Scroll progress",
        status: "stable",
        note: "Linha desenhada em tempo real via useScroll/useTransform conforme a página rola — adaptado da Aceternity UI (o `variant='scroll'` antigo não tinha scroll real, só cards estáticos alternados).",
        aliases: ["scroll progress timeline", "aceternity timeline"],
      },
    ],
    props: [
      {
        name: "items",
        type: "TimelineItem[] | TimelineScrollProgressEntry[]",
        required: true,
        description:
          "Lista de eventos: { title, description?, timestamp?, status?, icon?, actions? } (ou { title, content } quando variant='scroll-progress')",
      },
      {
        name: "variant",
        type: "'default' | 'compact' | 'reverse' | 'scroll' | 'scroll-progress' | 'progress' | 'activity'",
        default: "'default'",
        description: "Estilo visual/família — ver lista de variantes acima",
      },
      {
        name: "lastLine",
        type: "boolean",
        default: "false",
        description: "Exibe linha após o último item (família default/compact/reverse)",
      },
      {
        name: "heading",
        type: "React.ReactNode",
        default: "undefined",
        description: "Título opcional acima da lista (só variant='scroll-progress')",
      },
      {
        name: "description",
        type: "React.ReactNode",
        default: "undefined",
        description: "Texto opcional abaixo do título (só variant='scroll-progress')",
      },
    ],
  },
  {
    name: "stepper",
    title: "Stepper",
    group: "display",
    description: "Step indicator with horizontal/vertical orientation, status icons and content per step.",
    filePath: "src/components/ui/cn/stepper/Stepper.tsx",
    // NÃO absorve dot-stepper nem progress-steps de fato — Stepper só despacha por
    // `orientation` (horizontal/vertical), sem nenhum modo "dot"/"progress" próprio.
    // DotStepper.tsx é standalone com dispatch interno (variant: dot/dash/progress), zero
    // import de Stepper. ProgressSteps já confirmado como irmão standalone na validação do
    // Progress (numbered steps com SIZE_CIRCLE, também sem relação com Stepper). O `absorbs`
    // antigo escondia os dois, reais e funcionais, da sidebar via getVisibleComponents().
    keywords: ["steps", "wizard", "etapas"],
    props: [
      {
        name: "steps",
        type: "StepDef[]",
        required: true,
        description: "Array de { label, description?, content?, optional?, status? }",
      },
      { name: "activeStep", type: "number", description: "Índice do passo atual (controlado)" },
      { name: "defaultStep", type: "number", default: "0", description: "Passo inicial (não-controlado)" },
      { name: "onStepChange", type: "(step: number) => void", description: "Callback ao mudar de passo" },
      {
        name: "orientation",
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        description: "Orientação do stepper",
      },
      { name: "clickable", type: "boolean", default: "false", description: "Permite navegar clicando nos passos" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "children", type: "React.ReactNode", description: "Conteúdo extra abaixo do stepper" },
    ],
  },
  {
    name: "pagination",
    title: "Pagination",
    group: "data",
    description:
      "Page navigator with sibling pages, edge buttons, size variants, item count display and animated sliding indicator.",
    filePath: "src/components/ui/cn/pagination/Pagination.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    props: [
      {
        name: "page",
        type: "number",
        required: true,
        description: "Página atual (0-indexed)",
      },
      {
        name: "totalPages",
        type: "number",
        required: true,
        description: "Total de páginas",
      },
      {
        name: "onChange",
        type: "(page: number) => void",
        required: true,
        description: "Callback quando a página muda",
      },
      {
        name: "size",
        type: "'sm' | 'md'",
        default: "'md'",
        description: "Tamanho dos botões de página",
      },
      {
        name: "showEdges",
        type: "boolean",
        default: "true",
        description: "Exibe botões de primeira/última página",
      },
      {
        name: "siblings",
        type: "number",
        default: "1",
        description: "Número de páginas irmãs ao redor da atual",
      },
      {
        name: "totalItems",
        type: "number",
        default: "undefined",
        description: "Total de itens (usado para exibir 'Showing X of Y')",
      },
      {
        name: "pageSize",
        type: "number",
        default: "undefined",
        description: "Itens por página (usado para exibir 'Showing X of Y')",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro elemento nav raiz",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro elemento nav raiz",
      },
    ],
  },
  {
    name: "masonry",
    title: "Masonry",
    group: "layout",
    description: "Responsive masonry grid layout with configurable column counts per breakpoint.",
    filePath: "src/components/ui/cn/masonry/Masonry.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Itens a distribuir nas colunas",
      },
      {
        name: "columns",
        type: "number | { sm?: number; md?: number; lg?: number }",
        default: "3",
        description: "Número de colunas ou objeto com breakpoints",
      },
      {
        name: "gap",
        type: "number",
        default: "16",
        description: "Espaço entre itens em px",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container",
      },
    ],
  },
  {
    name: "rich-tooltip",
    title: "Rich Tooltip",
    group: "overlays",
    description: "Tooltip with title, icon, action button and 4 placements for richer content.",
    filePath: "src/components/ui/cn/rich-tooltip/RichTooltip.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "content",
        type: "ReactNode",
        required: true,
        description: "Conteúdo principal do tooltip",
      },
      {
        name: "children",
        type: "ReactElement",
        required: true,
        description: "Elemento que dispara o tooltip",
      },
      {
        name: "title",
        type: "ReactNode",
        default: "undefined",
        description: "Título em negrito no topo do tooltip",
      },
      {
        name: "icon",
        type: "ReactNode",
        default: "undefined",
        description: "Ícone ao lado do título",
      },
      {
        name: "action",
        type: "{ label: string; onClick: () => void }",
        default: "undefined",
        description: "Link de ação no rodapé do tooltip",
      },
      {
        name: "placement",
        type: "'top' | 'bottom' | 'left' | 'right'",
        default: "'top'",
        description: "Posicionamento do tooltip",
      },
      {
        name: "maxWidth",
        type: "number",
        default: "260",
        description: "Largura máxima do tooltip em px",
      },
    ],
  },
  {
    name: "drawer",
    title: "Drawer",
    group: "overlays",
    description: "Slide-in panel from any edge with header, footer, 4 sizes and overlay dismiss.",
    filePath: "src/components/ui/cn/drawer/Drawer.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "open",
        type: "boolean",
        required: true,
        description: "Controla se o drawer está aberto",
      },
      {
        name: "onClose",
        type: "() => void",
        required: true,
        description: "Callback chamado ao fechar",
      },
      {
        name: "side",
        type: "'right' | 'left' | 'bottom' | 'top'",
        default: "'right'",
        description: "Borda de onde o drawer desliza",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg' | 'xl'",
        default: "'md'",
        description: "Largura (ou altura) do drawer",
      },
      {
        name: "title",
        type: "string",
        default: "undefined",
        description: "Título no cabeçalho",
      },
      {
        name: "description",
        type: "string",
        default: "undefined",
        description: "Texto de descrição abaixo do título",
      },
      {
        name: "hideClose",
        type: "boolean",
        default: "false",
        description: "Oculta o botão × de fechar",
      },
      {
        name: "closeOnOverlay",
        type: "boolean",
        default: "true",
        description: "Fecha ao clicar no overlay",
      },
      {
        name: "closeOnEscape",
        type: "boolean",
        default: "true",
        description: "Fecha ao pressionar Escape",
      },
      {
        name: "footer",
        type: "ReactNode",
        default: "undefined",
        description: "Conteúdo do rodapé fixo",
      },
      {
        name: "footerAlign",
        type: "'left' | 'right' | 'center' | 'between'",
        default: "'right'",
        description: "Alinhamento dos elementos do rodapé",
      },
      {
        name: "children",
        type: "ReactNode",
        default: "undefined",
        description: "Conteúdo principal do drawer",
      },
    ],
  },
  {
    name: "alert-dialog",
    title: "Alert Dialog",
    group: "overlays",
    description: "Confirmation dialog with intent (danger/warning/primary), loading state and custom labels.",
    filePath: "src/components/ui/cn/alert-dialog/AlertDialog.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "open",
        type: "boolean",
        required: true,
        description: "Controla se o dialog está aberto",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        required: true,
        description: "Callback quando o estado muda",
      },
      {
        name: "title",
        type: "string",
        required: true,
        description: "Título do dialog",
      },
      {
        name: "description",
        type: "string",
        default: "undefined",
        description: "Texto descritivo complementar",
      },
      {
        name: "confirmLabel",
        type: "string",
        default: "'Confirmar'",
        description: "Texto do botão de confirmação",
      },
      {
        name: "cancelLabel",
        type: "string",
        default: "'Cancelar'",
        description: "Texto do botão de cancelamento",
      },
      {
        name: "onConfirm",
        type: "() => void",
        default: "undefined",
        description: "Callback ao confirmar",
      },
      {
        name: "onCancel",
        type: "() => void",
        default: "undefined",
        description: "Callback ao cancelar",
      },
      {
        name: "intent",
        type: "'danger' | 'warning' | 'primary'",
        default: "'danger'",
        description: "Cor do botão de confirmação",
      },
      {
        name: "loading",
        type: "boolean",
        default: "false",
        description: "Exibe spinner no botão de confirmação",
      },
    ],
  },
  {
    name: "context-card",
    title: "Context Card",
    group: "overlays",
    description: "Hover-triggered card popover for showing preview content without a click.",
    filePath: "src/components/ui/cn/context-card/ContextCard.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "trigger",
        type: "ReactNode",
        required: true,
        description: "Elemento que aciona o card ao passar o mouse",
      },
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Conteúdo do card popover",
      },
      {
        name: "placement",
        type: "'top' | 'bottom' | 'left' | 'right'",
        default: "'bottom'",
        description: "Posicionamento do card em relação ao trigger",
      },
      {
        name: "width",
        type: "number",
        default: "280",
        description: "Largura do card em px",
      },
      {
        name: "delay",
        type: "number",
        default: "200",
        description: "Delay em ms antes de exibir o card",
      },
    ],
  },
  {
    name: "activity-feed",
    title: "Activity Feed",
    group: "display",
    description: "Chronological activity list with avatars, icons, intents and timestamps.",
    filePath: "src/components/ui/cn/activity-feed/ActivityFeed.tsx",
    props: [
      {
        name: "items",
        type: "ActivityFeedItem[]",
        required: true,
        description: "Array de atividades { id, title, time, icon, intent, avatar }",
      },
      { name: "compact", type: "boolean", default: "false", description: "Layout compacto sem descrição" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "user-card",
    title: "User Card",
    group: "display",
    description: "Profile card with cover, avatar, bio, stats and follow toggle.",
    filePath: "src/components/ui/cn/user-card/UserCard.tsx",
    props: [
      { name: "name", type: "string", required: true, description: "Nome do usuário" },
      { name: "username", type: "string", description: "Handle/username (@)" },
      { name: "bio", type: "string", description: "Biografia curta" },
      { name: "avatar", type: "string", description: "URL do avatar" },
      { name: "avatarFallback", type: "string", description: "Iniciais para o fallback" },
      { name: "stats", type: "UserStat[]", default: "[]", description: "Array de { label, value } para métricas" },
      { name: "badge", type: "string", description: "Badge/role exibido abaixo do nome" },
      { name: "followed", type: "boolean", default: "false", description: "Estado de seguir (controlado)" },
      { name: "onFollow", type: "(followed: boolean) => void", description: "Callback ao seguir/deixar de seguir" },
      { name: "coverColor", type: "string", description: "Cor de fundo do cover" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "status-page",
    title: "Status Page",
    group: "feedback",
    description: "Service status dashboard with groups, operational/degraded/outage indicators and overall status.",
    filePath: "src/components/ui/cn/status-page/StatusPage.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "groups",
        type: "StatusGroup[]",
        required: true,
        description: "Grupos de serviços: { group, services: ServiceItem[] }",
      },
      {
        name: "title",
        type: "string",
        default: "'System Status'",
        description: "Título da página de status",
      },
      {
        name: "lastUpdated",
        type: "Date | string",
        default: "undefined",
        description: "Timestamp da última atualização",
      },
      {
        name: "overallStatus",
        type: "'operational' | 'degraded' | 'outage' | 'maintenance'",
        default: "undefined",
        description: "Status geral; se omitido, calcula o pior status entre todos os serviços",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container raiz",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container raiz",
      },
    ],
  },
  {
    name: "status-badge",
    title: "Status Badge",
    group: "display",
    description: "Colored dot presence badge with optional pulse animation and label.",
    filePath: "src/components/ui/cn/status-badge/StatusBadge.tsx",
    props: [
      {
        name: "status",
        type: "'online' | 'offline' | 'busy' | 'away' | 'idle'",
        required: true,
        description: "Estado de presença",
      },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do badge" },
      { name: "showLabel", type: "boolean", default: "false", description: "Exibir texto do status" },
      { name: "pulse", type: "boolean", default: "false", description: "Animar com pulso para status online" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "rating",
    title: "Rating",
    group: "inputs",
    description:
      "Star rating with half-star, custom icons, 3 sizes, read-only, toggle-off picker and show-value modes.",
    filePath: "src/components/ui/cn/rating/Rating.tsx",
    absorbs: ["rating-input"],
    keywords: ["rating input", "picker", "toggle off", "estrelas"],
    variants: [
      {
        prop: "toggleOff",
        value: "true",
        label: "Picker (toggle-off)",
        status: "stable",
        note: "Clicar o valor atual zera a nota (ex-RatingInput).",
        aliases: ["rating input", "rating-input", "picker", "toggle off"],
      },
    ],
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "value",
        type: "number",
        default: "undefined",
        description: "Valor atual (controlled)",
      },
      {
        name: "defaultValue",
        type: "number",
        default: "0",
        description: "Valor inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: number) => void",
        default: "undefined",
        description: "Callback quando a nota muda",
      },
      {
        name: "max",
        type: "number",
        default: "5",
        description: "Número de estrelas/ícones",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho dos ícones",
      },
      {
        name: "readOnly",
        type: "boolean",
        default: "false",
        description: "Desativa interação, apenas exibe o valor",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita e opacifica o componente",
      },
      {
        name: "allowHalf",
        type: "boolean",
        default: "false",
        description: "Permite seleção de meia estrela",
      },
      {
        name: "showValue",
        type: "boolean",
        default: "false",
        description: "Exibe o valor numérico ao lado das estrelas",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Label acima do rating",
      },
    ],
  },
  {
    name: "scroll-area",
    title: "Scroll Area",
    group: "layout",
    description: "Custom scrollable container with styled scrollbar, max-height/width and orientation.",
    filePath: "src/components/ui/cn/scroll-area/ScrollArea.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Conteúdo com scroll",
      },
      {
        name: "orientation",
        type: "'vertical' | 'horizontal' | 'both'",
        default: "'vertical'",
        description: "Direção do scroll permitido",
      },
      {
        name: "maxHeight",
        type: "number | string",
        default: "undefined",
        description: "Altura máxima antes de ativar scroll vertical",
      },
      {
        name: "maxWidth",
        type: "number | string",
        default: "undefined",
        description: "Largura máxima antes de ativar scroll horizontal",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container raiz",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container raiz",
      },
    ],
  },
  {
    name: "virtual-list",
    title: "Virtual List",
    group: "data",
    description: "Windowed virtual list for rendering large datasets efficiently with fixed row height.",
    filePath: "src/components/ui/cn/virtual-list/VirtualList.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "items",
        type: "T[]",
        required: true,
        description: "Array completo de itens",
      },
      {
        name: "itemHeight",
        type: "number",
        required: true,
        description: "Altura em px de cada item (fixo)",
      },
      {
        name: "height",
        type: "number",
        required: true,
        description: "Altura visível do contêiner em px",
      },
      {
        name: "renderItem",
        type: "(item: T, index: number) => ReactNode",
        required: true,
        description: "Função que renderiza cada item",
      },
      {
        name: "overscan",
        type: "number",
        default: "3",
        description: "Itens extras renderizados acima/abaixo da janela visível",
      },
      { name: "ariaLabel", type: "string", description: "Nome acessível do viewport de scroll (leitor de tela)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro viewport" },
    ],
  },
  {
    name: "tooltip",
    title: "Tooltip",
    group: "overlays",
    description: "Hover/click/focus floating content: tooltip, rich tooltip, popover, hover card and context card.",
    filePath: "src/components/ui/cn/tooltip/Tooltip.tsx",
    peerDeps: ["@/lib/utils"],
    // context-card foi aposentado nesta auditoria: ContextCard.tsx era standalone (revelação
    // via CSS puro :hover/:focus-within, zero delegação pro Tooltip), agora é um wrapper
    // genuíno como rich-tooltip/popover/hover-card (ver ContextCard.tsx) — absorbs volta a
    // ser verdadeiro pros 4.
    absorbs: ["rich-tooltip", "popover", "hover-card", "context-card"],
    keywords: ["rich tooltip", "rich-tooltip", "popover", "hover card", "hover-card", "floating"],
    variants: [
      {
        prop: "variant",
        value: "rich",
        label: "Rich tooltip",
        status: "stable",
        note: "Título/ícone/ação — absorvido pelo Super (ex-RichTooltip).",
        aliases: ["rich tooltip", "rich-tooltip"],
      },
      {
        prop: "trigger",
        value: "click",
        label: "Popover",
        status: "stable",
        note: "Popover clicável (título/footer) — absorvido pelo Super (ex-Popover).",
        aliases: ["popover"],
      },
      {
        prop: "trigger",
        value: "hover-card",
        label: "Hover card",
        status: "stable",
        note: "Card de preview em hover — absorvido pelo Super (ex-HoverCard).",
        aliases: ["hover card", "hover-card"],
      },
    ],
    props: [
      {
        name: "variant",
        type: "'simple' | 'rich' | 'card'",
        default: "'simple'",
        description:
          "Variante visual: simple (tooltip/popover padrão), rich (título/ícone/ação) ou card (preview hover/context)",
      },
      {
        name: "trigger",
        type: "'hover' | 'focus' | 'click'",
        default: "'hover'",
        description: "Modo de disparo (variant 'simple'): hover/focus exibem o tooltip; click renderiza um popover",
      },
      {
        name: "title",
        type: "ReactNode",
        default: "undefined",
        description: "variant 'rich' ou popover (trigger 'click'): título do conteúdo",
      },
      {
        name: "icon",
        type: "ReactNode",
        default: "undefined",
        description: "variant 'rich': ícone exibido ao lado do título",
      },
      {
        name: "action",
        type: "{ label: string; onClick: () => void }",
        default: "undefined",
        description: "variant 'rich': botão de ação no rodapé",
      },
      {
        name: "maxWidth",
        type: "number",
        default: "240",
        description: "variant 'rich': largura máxima do balão (px)",
      },
      {
        name: "description",
        type: "string",
        default: "undefined",
        description: "popover (trigger 'click'): texto descritivo abaixo do título",
      },
      {
        name: "footer",
        type: "ReactNode",
        default: "undefined",
        description: "popover (trigger 'click'): conteúdo do rodapé",
      },
      {
        name: "showClose",
        type: "boolean",
        default: "true",
        description: "popover (trigger 'click'): exibe o botão de fechar",
      },
      {
        name: "side",
        type: "'top' | 'bottom' | 'left' | 'right'",
        default: "'bottom'",
        description: "variant 'card': lado do card relativo ao trigger",
      },
      {
        name: "openDelay",
        type: "number",
        default: "300",
        description: "variant 'card': delay em ms antes de abrir no hover",
      },
      {
        name: "closeDelay",
        type: "number",
        default: "150",
        description: "variant 'card': delay em ms antes de fechar ao sair",
      },
      {
        name: "content",
        type: "ReactNode",
        required: true,
        description: "Conteúdo exibido no tooltip",
      },
      {
        name: "placement",
        type: "'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'left' | 'right'",
        default: "'top'",
        description: "Posicionamento relativo ao trigger",
      },
      {
        name: "delay",
        type: "number",
        default: "300",
        description: "Delay em ms antes de exibir",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o tooltip",
      },
      {
        name: "children",
        type: "ReactElement",
        required: true,
        description: "Elemento que dispara o tooltip (must forward ref)",
      },
    ],
  },
  {
    name: "popover",
    title: "Popover",
    group: "overlays",
    description: "Click-triggered popover panel with title, description, footer and placement.",
    filePath: "src/components/ui/cn/popover/Popover.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "content",
        type: "ReactNode",
        default: "undefined",
        description: "Conteúdo livre do popover",
      },
      {
        name: "placement",
        type: "'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'left' | 'right'",
        default: "'bottom'",
        description: "Posicionamento relativo ao trigger",
      },
      {
        name: "title",
        type: "string",
        default: "undefined",
        description: "Título em negrito no topo do popover",
      },
      {
        name: "description",
        type: "string",
        default: "undefined",
        description: "Texto de descrição abaixo do título",
      },
      {
        name: "footer",
        type: "ReactNode",
        default: "undefined",
        description: "Área de ações no rodapé",
      },
      {
        name: "showClose",
        type: "boolean",
        default: "false",
        description: "Exibe botão × no canto superior direito",
      },
      {
        name: "open",
        type: "boolean",
        default: "undefined",
        description: "Estado controlado de abertura",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        default: "undefined",
        description: "Callback quando o estado de abertura muda",
      },
      {
        name: "children",
        type: "ReactElement",
        required: true,
        description: "Elemento trigger (clicável)",
      },
    ],
  },
  {
    name: "tabs",
    title: "Tabs",
    group: "display",
    description:
      "Tab navigation with 4 variants (line/pill/card/enclosed), animated sliding indicator, icons, badges and TabPanel.",
    filePath: "src/components/ui/cn/tabs/Tabs.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    props: [
      {
        name: "items",
        type: "TabItem[]",
        required: true,
        description: "Lista de abas: { value, label, icon?, badge?, disabled? }",
      },
      {
        name: "value",
        type: "string",
        default: "undefined",
        description: "Aba ativa (controlled)",
      },
      {
        name: "defaultValue",
        type: "string",
        default: "undefined",
        description: "Aba ativa inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        default: "undefined",
        description: "Callback quando a aba muda",
      },
      {
        name: "variant",
        type: "'line' | 'pill' | 'card' | 'enclosed'",
        default: "'line'",
        description: "Estilo visual das abas",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho das abas",
      },
      {
        name: "align",
        type: "'start' | 'center' | 'end' | 'stretch'",
        default: "'start'",
        description: "Alinhamento das abas",
      },
    ],
  },
  {
    name: "progress",
    title: "Progress",
    group: "feedback",
    description:
      "Progress indicator with 5 intents, 4 sizes, animated fill, label, bar/ring/gauge/skill-list shapes and a self-driven loading-fake mode.",
    filePath: "src/components/ui/cn/progress/Progress.tsx",
    peerDeps: ["@/lib/utils"],
    absorbs: ["progress-ring", "gauge", "skill-bar"],
    keywords: [
      "progress ring",
      "progress-ring",
      "circular",
      "gauge",
      "skill bar",
      "skill-bar",
      "radial",
      "fake progress",
      "loading fake",
      "simulated",
    ],
    variants: [
      {
        prop: "shape",
        value: "ring",
        label: "Ring (circular)",
        status: "stable",
        note: "Progresso circular — absorvido pelo Super (ex-ProgressRing).",
        aliases: ["progress ring", "progress-ring", "circular", "radial"],
      },
      {
        prop: "shape",
        value: "gauge",
        label: "Gauge",
        status: "stable",
        note: "Medidor em arco — absorvido pelo Super (ex-Gauge).",
        aliases: ["gauge", "medidor"],
      },
      {
        prop: "mode",
        value: "skill-list",
        label: "Skill bars",
        status: "stable",
        note: "Lista de barras de habilidade — absorvido pelo Super (ex-SkillBar).",
        aliases: ["skill bar", "skill-bar", "skills"],
      },
      {
        prop: "mode",
        value: "fake",
        label: "Loading fake",
        status: "stable",
        note: "Progresso auto-incrementando com jitter (nunca fecha sozinho, sobe até `ceiling`) e mensagens de status rotativas. Origem: shadcndashboard, aprovado em docs/component-import/variant-intake/DECISIONS.md #10.",
        aliases: ["fake progress", "loading fake", "simulated progress"],
      },
    ],
    props: [
      {
        name: "shape",
        type: "'bar' | 'ring' | 'gauge'",
        default: "'bar'",
        description: "Forma: barra linear (padrão), 'ring' (circular) ou 'gauge' (arco)",
      },
      {
        name: "mode",
        type: "'single' | 'skill-list' | 'fake'",
        default: "'single'",
        description:
          "'skill-list' renderiza um array de barras rotuladas (absorve SkillBar); 'fake' roda auto-incremento com jitter",
      },
      {
        name: "messages",
        type: "string[]",
        default: "undefined",
        description: "mode='fake': mensagens de status rotativas, uma por faixa de progresso",
      },
      {
        name: "duration",
        type: "number",
        default: "4000",
        description: "mode='fake': tempo aproximado (ms) até estabilizar perto de `ceiling`",
      },
      {
        name: "ceiling",
        type: "number",
        default: "92",
        description: "mode='fake': teto máximo (0-100) que o auto-incremento atinge sozinho",
      },
      {
        name: "skills",
        type: "SkillItem[]",
        default: "undefined",
        description: "mode='skill-list': lista { label, value, max?, intent?, sublabel? }",
      },
      {
        name: "stroke",
        type: "number",
        default: "6",
        description: "shape='ring': espessura do traço",
      },
      {
        name: "value",
        type: "number",
        default: "undefined",
        description: "Valor atual (0 a max). Undefined = indeterminado",
      },
      {
        name: "max",
        type: "number",
        default: "100",
        description: "Valor máximo",
      },
      {
        name: "intent",
        type: "'primary' | 'info' | 'success' | 'warning' | 'danger'",
        default: "'primary'",
        description: "Cor da barra de progresso",
      },
      {
        name: "size",
        type: "'xs' | 'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Espessura da barra",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Label acima da barra",
      },
      {
        name: "showValue",
        type: "boolean",
        default: "false",
        description: "Exibe percentual ao lado do label",
      },
      {
        name: "animated",
        type: "boolean",
        default: "false",
        description: "Aplica animação de stripes na barra",
      },
    ],
  },
  {
    name: "spinner",
    title: "Spinner",
    group: "feedback",
    description:
      "CSS border-spin, orbital, dot and animated-text loader variants with 5 sizes, 4 intents and accessible label.",
    filePath: "src/components/ui/cn/spinner/Spinner.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["orbital", "orbit", "pulse", "loader", "aceternity", "bounce", "dots"],
    variants: [
      {
        prop: "variant",
        value: "orbital",
        label: "Orbital",
        status: "stable",
        note: "Núcleo pulsante + satélite orbitando (SVG/CSS puro) — origem: spinner-07.tsx do shadcndashboard.",
        aliases: ["orbital spinner", "orbit"],
      },
      {
        prop: "variant",
        value: "bounce-dots",
        label: "Bounce Dots",
        status: "stable",
        note: "Trio de pontos pulando em sequência — adaptado de LoaderOne (Aceternity UI).",
        aliases: ["dots loader", "aceternity loader one"],
      },
      {
        prop: "variant",
        value: "slide-dots",
        label: "Slide Dots",
        status: "stable",
        note: "Trio de pontos deslizando horizontalmente — adaptado de LoaderTwo (Aceternity UI).",
        aliases: ["sliding dots", "aceternity loader two"],
      },
      {
        prop: "variant",
        value: "morph-arrow",
        label: "Morph Arrow",
        status: "stable",
        note: "Seta SVG que se preenche em loop (pathLength + fill) — adaptado de LoaderThree (Aceternity UI).",
        aliases: ["arrow loader", "aceternity loader three"],
      },
      {
        prop: "variant",
        value: "shimmer-text",
        label: "Shimmer Text",
        status: "stable",
        note: "Texto com glitch cromático (duplo deslocamento de cor) — adaptado de LoaderFour (Aceternity UI).",
        aliases: ["text loader", "glitch text", "aceternity loader four"],
      },
      {
        prop: "variant",
        value: "pulse-text",
        label: "Pulse Text",
        status: "stable",
        note: "Texto com escala e glow letra a letra — adaptado de LoaderFive (Aceternity UI).",
        aliases: ["letter pulse", "aceternity loader five"],
      },
    ],
    props: [
      {
        name: "size",
        type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
        default: "'md'",
        description: "Tamanho do spinner",
      },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'neutral' | 'current'",
        default: "'primary'",
        description: "Cor do spinner (current usa a cor atual do texto)",
      },
      {
        name: "variant",
        type: "'ring' | 'orbital' | 'bounce-dots' | 'slide-dots' | 'morph-arrow' | 'shimmer-text' | 'pulse-text'",
        default: "'ring'",
        description:
          "Estilo visual — ring/orbital são ícones; bounce-dots/slide-dots são trios de pontos; morph-arrow é uma seta se preenchendo; shimmer-text/pulse-text animam o próprio texto de `text`",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Texto acessível abaixo do indicador (todas as variantes exceto shimmer-text/pulse-text)",
      },
      {
        name: "text",
        type: "string",
        default: "'Carregando...'",
        description: "Texto animado — usado só por variant='shimmer-text' e variant='pulse-text'",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "skeleton",
    title: "Skeleton",
    group: "feedback",
    description: "Loading placeholder block with pulse animation, 4 shapes and custom dimensions.",
    filePath: "src/components/ui/cn/skeleton/Skeleton.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "width",
        type: "string | number",
        default: "'100%'",
        description: "Largura (string CSS ou px number)",
      },
      {
        name: "height",
        type: "string | number",
        default: "'1rem'",
        description: "Altura (string CSS ou px number)",
      },
      {
        name: "shape",
        type: "'default' | 'circle' | 'rounded' | 'pill'",
        default: "'default'",
        description: "Forma do skeleton",
      },
      {
        name: "animate",
        type: "boolean",
        default: "true",
        description: "Ativa animação de pulse",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "modal",
    title: "Modal",
    group: "overlays",
    description: "Accessible dialog portal with focus trap, 5 sizes and modal/alert/drawer/side-panel variants.",
    filePath: "src/components/ui/cn/modal/Modal.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    absorbs: ["alert-dialog", "drawer", "side-panel"],
    keywords: ["dialog", "alert dialog", "alert-dialog", "drawer", "side panel", "side-panel", "sheet"],
    variants: [
      {
        prop: "variant",
        value: "alert",
        label: "Alert dialog",
        status: "stable",
        note: "Confirmação com intent/loading — absorvido pelo Super (ex-AlertDialog).",
        aliases: ["alert dialog", "alert-dialog", "confirm"],
      },
      {
        prop: "variant",
        value: "drawer",
        label: "Drawer",
        status: "stable",
        note: "Painel deslizante de borda — absorvido pelo Super (ex-Drawer).",
        aliases: ["drawer", "sheet"],
      },
      {
        prop: "variant",
        value: "panel",
        label: "Side panel",
        status: "stable",
        note: "Painel lateral colapsável — absorvido pelo Super (ex-SidePanel).",
        aliases: ["side panel", "side-panel"],
      },
      {
        prop: "entryDirection",
        value: "top",
        label: "Entry: direcional",
        status: "stable",
        note: "variant='modal': entra deslizando de uma borda (top/bottom/left/right) em vez do scale+fade padrão. Origem: dialog-01..06.tsx do shadcndashboard.",
        aliases: ["slide in", "direção de entrada", "entry direction"],
      },
    ],
    props: [
      {
        name: "variant",
        type: "'modal' | 'alert' | 'drawer' | 'panel'",
        default: "'modal'",
        description:
          "Família de renderização: modal (diálogo central), alert (confirmação), drawer (painel deslizante) ou panel (painel lateral colapsável)",
      },
      {
        name: "entryDirection",
        type: "'scale' | 'top' | 'bottom' | 'left' | 'right'",
        default: "'scale'",
        description:
          "variant='modal': direção de entrada do painel. 'scale' é o scale+fade-up original; as outras deslizam da borda indicada (CSS puro, var(--ks-motion-distance-lg))",
      },
      {
        name: "intent",
        type: "'danger' | 'warning' | 'primary'",
        default: "'danger'",
        description: "variant 'alert': cor/ícone do diálogo de confirmação",
      },
      {
        name: "confirmLabel",
        type: "string",
        default: "'Confirm'",
        description: "variant 'alert': rótulo do botão de confirmação",
      },
      {
        name: "cancelLabel",
        type: "string",
        default: "'Cancel'",
        description: "variant 'alert': rótulo do botão de cancelar",
      },
      {
        name: "onConfirm",
        type: "() => void",
        default: "undefined",
        description: "variant 'alert': callback ao confirmar",
      },
      {
        name: "loading",
        type: "boolean",
        default: "false",
        description: "variant 'alert': estado de carregamento dos botões",
      },
      {
        name: "side",
        type: "'right' | 'left' | 'bottom' | 'top'",
        default: "'right'",
        description: "variant 'drawer': borda da tela em que o painel desliza",
      },
      {
        name: "drawerSize",
        type: "'sm' | 'md' | 'lg' | 'xl'",
        default: "'md'",
        description: "variant 'drawer': escala de tamanho específica do drawer",
      },
      {
        name: "footer",
        type: "ReactNode",
        default: "undefined",
        description: "variant 'drawer': conteúdo do rodapé do painel",
      },
      {
        name: "panel",
        type: "ReactNode",
        default: "undefined",
        description: "variant 'panel': conteúdo do painel lateral",
      },
      {
        name: "panelSide",
        type: "'left' | 'right'",
        default: "'left'",
        description: "variant 'panel': lado em que o painel é ancorado",
      },
      {
        name: "panelWidth",
        type: "number",
        default: "240",
        description: "variant 'panel': largura do painel quando aberto (px)",
      },
      {
        name: "defaultOpen",
        type: "boolean",
        default: "true",
        description: "variant 'panel': estado inicial aberto no modo não-controlado",
      },
      {
        name: "open",
        type: "boolean",
        required: true,
        description: "Controla se o modal está aberto",
      },
      {
        name: "onClose",
        type: "() => void",
        required: true,
        description: "Callback chamado ao fechar",
      },
      {
        name: "title",
        type: "string",
        default: "undefined",
        description: "Título no cabeçalho do modal",
      },
      {
        name: "description",
        type: "string",
        default: "undefined",
        description: "Texto de descrição abaixo do título",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg' | 'xl' | 'full'",
        default: "'md'",
        description: "Largura máxima do modal",
      },
      {
        name: "closeOnOverlay",
        type: "boolean",
        default: "true",
        description: "Fecha ao clicar no overlay",
      },
      {
        name: "closeOnEscape",
        type: "boolean",
        default: "true",
        description: "Fecha ao pressionar Escape",
      },
      {
        name: "hideClose",
        type: "boolean",
        default: "false",
        description: "Oculta o botão × no cabeçalho",
      },
      {
        name: "children",
        type: "ReactNode",
        default: "undefined",
        description: "Conteúdo do modal (use ModalBody, ModalFooter)",
      },
    ],
  },
  {
    name: "separator",
    title: "Separator",
    group: "layout",
    description: "Horizontal or vertical divider with label, 3 styles and configurable spacing.",
    filePath: "src/components/ui/cn/separator/Separator.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "orientation",
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        description: "Direção do separador",
      },
      {
        name: "variant",
        type: "'solid' | 'dashed' | 'dotted'",
        default: "'solid'",
        description: "Estilo da linha",
      },
      {
        name: "label",
        type: "ReactNode",
        default: "undefined",
        description: "Texto ou elemento centralizado na linha",
      },
      {
        name: "labelAlign",
        type: "'start' | 'center' | 'end'",
        default: "'center'",
        description: "Posição do label",
      },
      {
        name: "spacing",
        type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
        default: "undefined",
        description: "Margem vertical (horizontal) ao redor do separador — sem margem se omitido",
      },
      {
        name: "decorative",
        type: "boolean",
        default: "true",
        description:
          "Quando true, usa role='none' (fora da árvore de acessibilidade); quando false, usa role='separator'",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "slider",
    title: "Slider",
    group: "inputs",
    description: "Single-value or dual-thumb range input with marks, label, value display and intent colors.",
    filePath: "src/components/ui/cn/slider/Slider.tsx",
    absorbs: ["range-slider"],
    keywords: ["range", "dual", "min max", "dois valores", "preview", "hover"],
    variants: [
      {
        prop: "range",
        value: "true",
        label: "Range (dois thumbs)",
        status: "stable",
        note: "Seletor de intervalo com dois thumbs (ex-RangeSlider).",
        aliases: ["range slider", "range-slider", "dual slider", "intervalo", "dois valores"],
      },
      {
        prop: "previewOnHover",
        value: "true",
        label: "Preview on hover",
        status: "stable",
        note: "Segmento de destino destacado no hover — origem: slider-01/02/03.tsx do shadcndashboard.",
        aliases: ["preview", "hover preview"],
      },
    ],
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "range",
        type: "boolean",
        default: "false",
        description:
          "Ativa o modo de intervalo com dois thumbs (ex-RangeSlider). Com range=true, value/defaultValue/onChange operam com [number, number].",
      },
      {
        name: "showValues",
        type: "boolean",
        default: "true",
        description: "range=true: exibe o par de valores (lo – hi)",
      },
      {
        name: "value",
        type: "number",
        default: "undefined",
        description: "Valor atual (controlled)",
      },
      {
        name: "defaultValue",
        type: "number",
        default: "0",
        description: "Valor inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: number) => void",
        default: "undefined",
        description: "Callback quando o valor muda",
      },
      {
        name: "min",
        type: "number",
        default: "0",
        description: "Valor mínimo",
      },
      {
        name: "max",
        type: "number",
        default: "100",
        description: "Valor máximo",
      },
      {
        name: "step",
        type: "number",
        default: "1",
        description: "Incremento por passo",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Label acima do slider",
      },
      {
        name: "showValue",
        type: "boolean",
        default: "false",
        description: "Exibe valor atual ao lado do label",
      },
      {
        name: "marks",
        type: "SliderMark[]",
        default: "undefined",
        description: "Marcadores de valor: { value, label? }[]",
      },
      {
        name: "previewOnHover",
        type: "boolean",
        default: "false",
        description:
          "Destaca o segmento entre o valor atual e a posição do cursor ao passar o mouse na trilha, antes de clicar/arrastar (só no modo single, range=false)",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Espessura da trilha e tamanho do thumb",
      },
      {
        name: "intent",
        type: "'primary' | 'info' | 'success' | 'warning' | 'danger'",
        default: "'primary'",
        description: "Cor da trilha preenchida",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o slider",
      },
      {
        name: "className",
        type: "string",
        description: "Classes extras pro container raiz",
      },
      {
        name: "style",
        type: "CSSProperties",
        description: "Estilos inline pro container raiz",
      },
    ],
  },
  {
    name: "range-slider",
    title: "Range Slider",
    group: "inputs",
    description: "Dual-thumb range selector with min/max constraints and value display.",
    filePath: "src/components/ui/cn/range-slider/RangeSlider.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "value",
        type: "[number, number]",
        default: "undefined",
        description: "Par [mín, máx] atual (controlled)",
      },
      {
        name: "defaultValue",
        type: "[number, number]",
        default: "[25, 75]",
        description: "Par inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: [number, number]) => void",
        default: "undefined",
        description: "Callback quando o intervalo muda",
      },
      {
        name: "min",
        type: "number",
        default: "0",
        description: "Valor mínimo possível",
      },
      {
        name: "max",
        type: "number",
        default: "100",
        description: "Valor máximo possível",
      },
      {
        name: "step",
        type: "number",
        default: "1",
        description: "Incremento por passo",
      },
      {
        name: "label",
        type: "string",
        default: "undefined",
        description: "Label acima do range slider",
      },
      {
        name: "showValues",
        type: "boolean",
        default: "true",
        description: "Exibe os valores mín e máx selecionados",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita o range slider",
      },
    ],
  },
  {
    name: "toggle",
    title: "Toggle",
    group: "inputs",
    description:
      "Standalone pressed/unpressed button (aria-pressed) — favorite, mute, bold/italic isolado numa toolbar.",
    filePath: "src/components/ui/cn/toggle/Toggle.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["pressed", "aria-pressed", "toolbar button", "favoritar", "mute", "toggle button"],
    props: [
      {
        name: "pressed",
        type: "boolean",
        default: "undefined",
        description: "Estado pressionado (controlled)",
      },
      {
        name: "defaultPressed",
        type: "boolean",
        default: "false",
        description: "Estado inicial (uncontrolled)",
      },
      {
        name: "onPressedChange",
        type: "(pressed: boolean) => void",
        default: "undefined",
        description: "Callback quando o estado muda",
      },
      {
        name: "variant",
        type: "'outline' | 'solid' | 'ghost'",
        default: "'outline'",
        description: "Estilo visual — mesmo vocabulário do ToggleGroup",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho do botão",
      },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
        default: "undefined",
        description: "Cor quando pressionado — omitir usa destaque neutro (uso comum: toolbar bold/italic)",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        description: "Desabilita interação",
      },
      {
        name: "aria-label",
        type: "string",
        default: "undefined",
        description: "Obrigatório quando o toggle só tem ícone (sem texto visível)",
      },
      {
        name: "children",
        type: "React.ReactNode",
        required: true,
        description: "Conteúdo do botão (texto, ícone ou ambos)",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "toggle-group",
    title: "Toggle Group",
    group: "inputs",
    description:
      "Button toggle group with single/multiple selection, 3 variants, sizes and segmented/chip/filter modes.",
    filePath: "src/components/ui/cn/toggle-group/ToggleGroup.tsx",
    peerDeps: ["@/lib/utils"],
    absorbs: ["segmented-control", "chip-group", "filter-bar"],
    keywords: [
      "segmented",
      "segmented-control",
      "segmented control",
      "chip group",
      "chip-group",
      "filter bar",
      "filter-bar",
      "filtro",
      "pills",
    ],
    variants: [
      {
        prop: "variant",
        value: "segmented",
        label: "Segmented control",
        status: "stable",
        note: "Indicador deslizante (segmented) — absorvido pelo Super (ex-SegmentedControl).",
        aliases: ["segmented", "segmented control", "segmented-control"],
      },
      {
        prop: "variant",
        value: "chip",
        label: "Chip group",
        status: "stable",
        note: "Chips selecionáveis — absorvido pelo Super (ex-ChipGroup).",
        aliases: ["chip group", "chip-group", "chips"],
      },
      {
        prop: "variant",
        value: "filter",
        label: "Filter bar",
        status: "stable",
        note: "Barra de filtro com counts/clear — absorvido pelo Super (ex-FilterBar).",
        aliases: ["filter bar", "filter-bar", "filtro"],
      },
    ],
    props: [
      {
        name: "variant",
        type: "'outline' | 'solid' | 'ghost' | 'segmented' | 'chip' | 'filter'",
        default: "'outline'",
        description:
          "Família de renderização: outline/solid/ghost (toggle base com items[]), 'segmented' (indicador deslizante, options[]), 'chip' (chips selecionáveis, chips[]) ou 'filter' (barra de filtros com contagem, options[])",
      },
      {
        name: "type",
        type: "'single' | 'multiple'",
        default: "'single'",
        description: "Modo de seleção: único ou múltiplo",
      },
      {
        name: "items",
        type: "ToggleGroupItem[]",
        required: true,
        description: "Lista de opções (variants outline/solid/ghost): { value, label, disabled? }",
      },
      {
        name: "options",
        type: "SegmentedControlOption[] | FilterBarOption[]",
        default: "undefined",
        description: "variant='segmented'|'filter': lista de opções (FilterBarOption adiciona count?)",
      },
      {
        name: "chips",
        type: "ChipGroupChip[]",
        default: "undefined",
        description: "variant='chip': chips { id, label, icon?, disabled? }",
      },
      {
        name: "multiSelect",
        type: "boolean",
        default: "true",
        description: "variant='chip'|'filter': permite selecionar múltiplos itens",
      },
      {
        name: "clearable",
        type: "boolean",
        default: "true",
        description: "variant='filter': exibe botão para limpar os filtros",
      },
      {
        name: "fullWidth",
        type: "boolean",
        default: "false",
        description: "variant='segmented': expande para 100% da largura",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho dos botões",
      },
      {
        name: "value",
        type: "string | string[]",
        default: "undefined",
        description: "Valor(es) selecionado(s) (controlled)",
      },
      {
        name: "onChange",
        type: "(value: string | string[]) => void",
        default: "undefined",
        description: "Callback quando a seleção muda",
      },
    ],
  },
  {
    name: "segmented-control",
    title: "Segmented Control",
    group: "inputs",
    description: "Pill-style option selector with sliding active indicator and 3 sizes.",
    filePath: "src/components/ui/cn/segmented-control/SegmentedControl.tsx",
    peerDeps: ["@/lib/utils"],
    props: [
      {
        name: "options",
        type: "SegmentedControlOption[]",
        required: true,
        description: "Lista de opções: { value, label, disabled? }",
      },
      {
        name: "value",
        type: "string",
        default: "undefined",
        description: "Opção selecionada (controlled)",
      },
      {
        name: "defaultValue",
        type: "string",
        default: "undefined",
        description: "Opção inicial (uncontrolled)",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        default: "undefined",
        description: "Callback quando a seleção muda",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: "Tamanho dos segmentos",
      },
      {
        name: "fullWidth",
        type: "boolean",
        default: "false",
        description: "Expande para 100% da largura",
      },
      {
        name: "className",
        type: "string",
        description: "Classes CSS extras",
      },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras",
      },
    ],
  },
  {
    name: "accordion",
    title: "Accordion",
    group: "display",
    description:
      "Collapsible accordion with single/multiple expansion, 3 variants, icon support and single-panel mode.",
    filePath: "src/components/ui/cn/accordion/Accordion.tsx",
    peerDeps: ["@/lib/utils"],
    // NÃO absorve de fato — accordion-group/multi-accordion/collapsible são implementações
    // paralelas independentes, cada uma com API própria (mesmo achado do avatar/avatar-group)
    keywords: [
      "collapse",
      "expand",
      "painel",
      "disclosure",
      "sanfona",
      "multi-accordion",
      "accordion-group",
      "collapsible",
    ],
    variants: [
      {
        prop: "multiple",
        value: "true",
        label: "Múltiplos abertos",
        status: "stable",
        note: "Permite vários painéis abertos ao mesmo tempo (ex-MultiAccordion / AccordionGroup multi).",
        aliases: ["multi accordion", "multi-accordion", "accordion group", "accordion-group"],
      },
    ],
    props: [
      {
        name: "items",
        type: "AccordionItemDef[]",
        required: true,
        description: "Lista de painéis: { value, label, icon?, children, disabled? }",
      },
      {
        name: "value",
        type: "string | string[]",
        default: "undefined",
        description: "Painel(is) aberto(s) (controlled)",
      },
      {
        name: "defaultValue",
        type: "string | string[]",
        default: "undefined",
        description: "Painel(is) inicial(is) (uncontrolled)",
      },
      {
        name: "multiple",
        type: "boolean",
        default: "false",
        description: "Permite múltiplos painéis abertos ao mesmo tempo",
      },
      {
        name: "onChange",
        type: "(value: string | string[]) => void",
        default: "undefined",
        description: "Callback quando a seleção muda",
      },
      {
        name: "variant",
        type: "'default' | 'separated' | 'ghost'",
        default: "'default'",
        description: "Estilo visual do accordion",
      },
    ],
  },
  // ── accordion-group
  {
    name: "accordion-group",
    title: "Accordion Group",
    group: "display",
    description: "Multiple accordion panels with single or multi-open mode and intent variants.",
    filePath: "src/components/ui/cn/accordion-group/AccordionGroup.tsx",
    props: [
      {
        name: "items",
        type: "AccordionGroupItem[]",
        required: true,
        description: "Painéis { id, trigger, content, disabled? }",
      },
      {
        name: "type",
        type: "'single' | 'multi'",
        default: "'single'",
        description: "Quantos painéis podem abrir simultaneamente",
      },
      {
        name: "variant",
        type: "'default' | 'card' | 'flush'",
        default: "'default'",
        description: "Estilo visual",
      },
      { name: "defaultOpen", type: "string | string[]", description: "IDs abertos por padrão" },
      { name: "value", type: "string | string[]", description: "IDs abertos (controlado)" },
      { name: "onChange", type: "(value: string | string[]) => void", description: "Callback ao abrir/fechar" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  // ── aspect-ratio
  {
    name: "aspect-ratio",
    title: "Aspect Ratio",
    group: "layout",
    description: "Container that maintains a fixed width/height ratio for any child content.",
    filePath: "src/components/ui/cn/aspect-ratio/AspectRatio.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Conteúdo a manter proporção" },
      { name: "ratio", type: "number", default: "16/9", description: "Razão largura/altura (ex: 16/9)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      {
        name: "style",
        type: "React.CSSProperties",
        description: "Estilos inline extras (mesclado com o padding-bottom calculado)",
      },
    ],
  },
  // ── button-group
  {
    name: "button-group",
    title: "Button Group",
    group: "inputs",
    description: "Horizontal or vertical set of buttons with optional attached (joined) styling.",
    filePath: "src/components/ui/cn/button-group/ButtonGroup.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Botões filhos" },
      {
        name: "orientation",
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        description: "Orientação do grupo",
      },
      { name: "attached", type: "boolean", default: "true", description: "Unir bordas entre botões adjacentes" },
      { name: "aria-label", type: "string", description: "Nome acessível do grupo (role=group)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── calendar
  {
    name: "calendar",
    title: "Calendar",
    group: "inputs",
    description: "Month calendar grid with single/range/multiple selection, event chips and external navigation.",
    filePath: "src/components/ui/cn/calendar/Calendar.tsx",
    keywords: ["range", "multiple", "date range", "multi-select dates"],
    variants: [
      {
        prop: "mode",
        value: "range",
        label: "Range",
        status: "stable",
        note: "Seleção de intervalo (clique 2x: início/fim) direto no Calendar standalone — não delega mais só pro DatePicker. Origem: calendar-04/06/09.tsx do shadcndashboard.",
        aliases: ["date range", "range calendar"],
      },
      {
        prop: "mode",
        value: "multiple",
        label: "Multiple",
        status: "stable",
        note: "Qualquer número de datas, cada uma alternada independente.",
        aliases: ["multi-select", "multiple dates"],
      },
    ],
    props: [
      {
        name: "mode",
        type: "'single' | 'range' | 'multiple'",
        default: "'single'",
        description:
          "'single' delega pro DatePicker mode='inline' (comportamento original inalterado); 'range' e 'multiple' são implementados no próprio Calendar",
      },
      {
        name: "value",
        type: "Date | CalendarRange | Date[]",
        description: "Valor selecionado (controlado) — formato depende de `mode`",
      },
      { name: "defaultValue", type: "Date | CalendarRange | Date[]", description: "Valor inicial (não-controlado)" },
      {
        name: "onChange",
        type: "(value: Date | CalendarRange | Date[]) => void",
        description: "Callback ao selecionar — formato depende de `mode`",
      },
      { name: "events", type: "CalendarEvent[]", description: "Chips de eventos nos dias (só mode='single')" },
      {
        name: "onEventClick",
        type: "(event: CalendarEvent) => void",
        description: "Callback ao clicar em evento (só mode='single')",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── chat-bubble
  {
    name: "chat-bubble",
    title: "Chat Bubble",
    group: "display",
    description: "Single chat message bubble with sender info, timestamp and read status.",
    filePath: "src/components/ui/cn/chat-bubble/ChatBubble.tsx",
    props: [
      { name: "message", type: "string", required: true, description: "Texto da mensagem" },
      { name: "side", type: "'left' | 'right'", default: "'left'", description: "Lado do bubble na conversa" },
      { name: "time", type: "string", description: "Timestamp formatado" },
      { name: "senderName", type: "string", description: "Nome do remetente" },
      { name: "avatar", type: "string", description: "URL do avatar" },
      { name: "avatarFallback", type: "string", description: "Iniciais para o fallback" },
      { name: "status", type: "'sent' | 'delivered' | 'read' | 'error'", description: "Status de entrega" },
      { name: "isTyping", type: "boolean", default: "false", description: "Exibir indicador de digitação" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── chat kit (2026-09-03): Marker, Bubble, Message, Attachment, Message Scroller
  {
    name: "marker",
    title: "Marker",
    group: "chat",
    description: "Inline conversation marker — status line, bordered note or centered separator.",
    filePath: "src/components/ui/cn/marker/Marker.tsx",
    peerDeps: ["@/lib/utils", "@radix-ui/react-slot"],
    keywords: ["separador de conversa", "status de sistema", "divider", "nota de sistema"],
    props: [
      {
        name: "variant",
        type: "'default' | 'border' | 'separator'",
        default: "'default'",
        description: "Estilo visual",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Renderiza como o filho (via Slot) em vez de <div>",
      },
      { name: "children", type: "React.ReactNode", required: true, description: "Conteúdo (texto/ícone)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "bubble",
    title: "Bubble",
    group: "chat",
    description: "Chat message surface — 7 intents, start/end alignment, reactions and grouping.",
    filePath: "src/components/ui/cn/bubble/Bubble.tsx",
    peerDeps: ["@/lib/utils", "@radix-ui/react-slot"],
    keywords: ["balão de chat", "mensagem", "chat message", "reactions"],
    props: [
      {
        name: "variant",
        type: "'default' | 'secondary' | 'muted' | 'tinted' | 'outline' | 'ghost' | 'destructive'",
        default: "'default'",
        description: "Cor/intent da bolha",
      },
      {
        name: "align",
        type: "'start' | 'end'",
        default: "'start'",
        description: "Lado da conversa (esquerda/direita)",
      },
      {
        name: "children",
        type: "React.ReactNode",
        required: true,
        description: "Conteúdo da mensagem (usar <BubbleContent>)",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "message",
    title: "Message",
    group: "chat",
    description: "Conversation row layout — avatar, header, bubble slot and footer, start/end aligned.",
    filePath: "src/components/ui/cn/message/Message.tsx",
    peerDeps: ["@/lib/utils", "@/components/ui/cn/avatar"],
    keywords: ["linha de mensagem", "conversation row", "chat row"],
    props: [
      {
        name: "align",
        type: "'start' | 'end'",
        default: "'start'",
        description: "Propaga via Context pra Content/Header/Footer",
      },
      {
        name: "children",
        type: "React.ReactNode",
        required: true,
        description: "MessageAvatar + MessageContent (Header/bolha/Footer)",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "attachment",
    title: "Attachment",
    group: "chat",
    description: "Attached file/image card with upload states, actions and horizontal-scroll group.",
    filePath: "src/components/ui/cn/attachment/Attachment.tsx",
    peerDeps: ["@/lib/utils", "@/components/ui/cn/spinner", "@radix-ui/react-slot"],
    keywords: ["anexo", "arquivo anexado", "file card", "upload state"],
    props: [
      {
        name: "state",
        type: "'idle' | 'uploading' | 'processing' | 'error' | 'done'",
        default: "'done'",
        description: "Estado do upload — 'uploading'/'processing' aplicam shimmer no título",
      },
      { name: "size", type: "'default' | 'sm' | 'xs'", default: "'default'", description: "Densidade do card" },
      {
        name: "orientation",
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        description: "Direção do layout interno",
      },
      {
        name: "children",
        type: "React.ReactNode",
        required: true,
        description: "AttachmentMedia + AttachmentContent + AttachmentActions",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "message-scroller",
    title: "Message Scroller",
    group: "chat",
    description:
      "Chat transcript scroller — auto-follows streaming content while at the live edge, plus jump-to-end button.",
    filePath: "src/components/ui/cn/message-scroller/MessageScroller.tsx",
    peerDeps: ["@/lib/utils", "@/components/ui/cn/button"],
    keywords: ["scroll de conversa", "auto-scroll", "seguir streaming", "jump to bottom", "transcript"],
    props: [
      {
        name: "MessageScrollerProvider",
        type: "{ autoScroll?: boolean; defaultScrollPosition?: 'start' | 'end' | 'last-anchor' }",
        description: "Contexto raiz — dono do estado de scroll (não renderiza DOM)",
      },
      {
        name: "MessageScroller / MessageScrollerViewport / MessageScrollerContent",
        type: "React.ReactNode",
        description: "Moldura, elemento com scroll de verdade (overflow-y-auto) e container da transcrição (role=log)",
      },
      {
        name: "MessageScrollerItem",
        type: "{ scrollAnchor?: boolean }",
        description: "Wrapper de 1 linha da transcrição — scrollAnchor é aceito na API como ponto de extensão futuro",
      },
      {
        name: "MessageScrollerButton",
        type: "{ side?: 'start' | 'end' }",
        description: "Botão flutuante de pular pro início/fim — some sozinho quando já está naquela borda",
      },
      {
        name: "useMessageScroller / useMessageScrollerScrollable",
        type: "() => {...}",
        description: "Hooks: {scrollToStart, scrollToEnd} e {start, end} (true = ainda dá pra rolar naquela direção)",
      },
    ],
  },
  // ── chip-group
  {
    name: "chip-group",
    title: "Chip Group",
    group: "inputs",
    description: "Selectable chip filter set with single or multi-select and intent variants.",
    filePath: "src/components/ui/cn/chip-group/ChipGroup.tsx",
    props: [
      {
        name: "chips",
        type: "ChipGroupChip[]",
        required: true,
        description: "Array de { id, label, icon?, disabled? }",
      },
      { name: "value", type: "string[]", description: "Chips selecionados (controlado)" },
      { name: "defaultValue", type: "string[]", description: "Seleção inicial (não-controlado)" },
      { name: "onChange", type: "(value: string[]) => void", description: "Callback ao selecionar" },
      { name: "multiSelect", type: "boolean", default: "false", description: "Permitir múltipla seleção" },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
        default: "'primary'",
        description: "Cor do estado selecionado",
      },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho dos chips" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── collapsible
  {
    name: "collapsible",
    title: "Collapsible",
    group: "display",
    description: "Single toggle panel with smooth height transition and optional disabled state.",
    filePath: "src/components/ui/cn/collapsible/Collapsible.tsx",
    props: [
      { name: "title", type: "React.ReactNode", required: true, description: "Cabeçalho clicável" },
      { name: "children", type: "React.ReactNode", required: true, description: "Conteúdo ocultável" },
      { name: "open", type: "boolean", description: "Controlado externamente" },
      { name: "defaultOpen", type: "boolean", default: "false", description: "Aberto por padrão" },
      { name: "onOpenChange", type: "(open: boolean) => void", description: "Callback ao abrir/fechar" },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilitar interação" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  // ── dot-stepper
  {
    name: "dot-stepper",
    title: "Dot Stepper",
    group: "display",
    description: "Dot-based step progress indicator with variant and click navigation.",
    filePath: "src/components/ui/cn/dot-stepper/DotStepper.tsx",
    props: [
      { name: "steps", type: "number", required: true, description: "Número total de passos" },
      { name: "current", type: "number", required: true, description: "Índice do passo atual" },
      { name: "onChange", type: "(index: number) => void", description: "Callback ao clicar em um dot" },
      { name: "variant", type: "'dot' | 'dash' | 'progress'", default: "'dot'", description: "Estilo do indicador" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── dropdown-menu
  {
    name: "dropdown-menu",
    title: "Dropdown Menu",
    group: "overlays",
    description: "Triggered menu (click/right-click/hover) with grouped items, icons, shortcuts and separators.",
    filePath: "src/components/ui/cn/dropdown-menu/DropdownMenu.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    absorbs: ["context-menu", "floating-menu"],
    keywords: ["context menu", "context-menu", "right click", "floating menu", "floating-menu", "menu"],
    variants: [
      {
        prop: "trigger",
        value: "contextmenu",
        label: "Context menu",
        status: "stable",
        note: "Menu de clique-direito — absorvido pelo Super (ex-ContextMenu).",
        aliases: ["context menu", "context-menu", "right click"],
      },
      {
        prop: "trigger",
        value: "hover",
        label: "Floating menu",
        status: "stable",
        note: "Menu por hover — absorvido pelo Super (ex-FloatingMenu).",
        aliases: ["floating menu", "floating-menu"],
      },
      {
        prop: "header",
        value: "ReactNode",
        label: "Header",
        status: "stable",
        note: 'Conteúdo livre no topo do menu (trigger="click"), antes de todos os grupos/itens — ex.: avatar+nome do usuário. Origem: shadcndashboard, aprovado em docs/component-import/variant-intake/DECISIONS.md #8.',
      },
    ],
    props: [
      {
        name: "trigger",
        type: "'click' | 'contextmenu' | 'hover'",
        default: "'click'",
        description:
          "Como o menu abre: click (dropdown clássico), contextmenu (clique-direito, absorve ContextMenu) ou hover (absorve FloatingMenu)",
      },
      {
        name: "openOnHover",
        type: "boolean",
        default: "false",
        description: "Só com trigger 'hover': true abre ao passar o mouse; false alterna no clique",
      },
      { name: "items", type: "MenuEntry[]", required: true, description: "Itens do menu (grupos, separadores, ações)" },
      {
        name: "header",
        type: "React.ReactNode",
        default: "undefined",
        description: 'Conteúdo livre renderizado no topo do menu (só trigger="click"), antes de todos os itens',
      },
      {
        name: "placement",
        type: "'bottom-start' | 'bottom-end' | 'top-start' | 'top-end' | 'left' | 'right'",
        default: "'bottom-start'",
        description: "Posição do menu",
      },
      { name: "children", type: "React.ReactElement", required: true, description: "Elemento que dispara o menu" },
    ],
  },
  // ── fab
  {
    name: "fab",
    title: "FAB",
    group: "inputs",
    description: "Floating Action Button with optional speed-dial sub-actions, fixed corner or inline positioning.",
    filePath: "src/components/ui/cn/fab/Fab.tsx",
    // quick-actions absorvido nesta auditoria: implementava o mesmo conceito (botão circular +
    // speed-dial) de forma totalmente independente, sem nenhum absorbs ligando os dois — Fab
    // ganhou position="inline"/placement de 4 direções/intent por ação (as 3 features
    // exclusivas do QuickActions) pra poder absorver de verdade. Ver QuickActions.tsx.
    absorbs: ["quick-actions"],
    props: [
      { name: "icon", type: "React.ReactNode", required: true, description: "Ícone principal" },
      {
        name: "actions",
        type: "FabAction[]",
        description: "Sub-ações do speed-dial { icon, label, onClick, disabled?, intent? }",
      },
      {
        name: "position",
        type: "'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'inline'",
        default: "'bottom-right'",
        description: "Posição fixa num canto da tela, ou 'inline' pra renderizar no fluxo normal do documento",
      },
      {
        name: "placement",
        type: "'top' | 'bottom' | 'left' | 'right'",
        description:
          "Direção de expansão das ações. Se omitido, é inferida de `position` (fixed); útil sobretudo com position='inline'",
      },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral'",
        default: "'primary'",
        description: "Cor do botão",
      },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do botão" },
      {
        name: "tooltip",
        type: "string",
        description: "Nome acessível do botão principal (aria-label + tooltip nativo). Recomendado sempre informar.",
      },
      { name: "onClick", type: "() => void", description: "Callback ao clicar (sem sub-ações)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── feature-list
  {
    name: "feature-list",
    title: "Feature List",
    group: "display",
    description: "List of features with check/cross icons and intent color variants.",
    filePath: "src/components/ui/cn/feature-list/FeatureList.tsx",
    props: [
      {
        name: "items",
        type: "FeatureItem[]",
        required: true,
        description: "Array de { title, description?, icon?, available? }",
      },
      {
        name: "variant",
        type: "'check' | 'numbered' | 'icon'",
        default: "'check'",
        description: "Estilo do marcador",
      },
      {
        name: "intent",
        type: "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
        default: "'primary'",
        description: "Cor dos ícones/marcadores",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── floating-bar
  {
    name: "floating-bar",
    title: "Floating Bar",
    group: "layout",
    description: "Fixed toolbar bar that appears/disappears with optional dismiss button.",
    filePath: "src/components/ui/cn/floating-bar/FloatingBar.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Conteúdo da barra" },
      { name: "position", type: "'top' | 'bottom'", default: "'bottom'", description: "Posição vertical da barra" },
      { name: "visible", type: "boolean", default: "true", description: "Controla visibilidade" },
      { name: "onDismiss", type: "() => void", description: "Callback ao fechar" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── floating-label-input
  {
    name: "floating-label-input",
    title: "Floating Label Input",
    group: "inputs",
    description: "Text input where the label floats above the field when focused or filled.",
    filePath: "src/components/ui/cn/floating-label-input/FloatingLabelInput.tsx",
    props: [
      { name: "label", type: "string", required: true, description: "Label flutuante" },
      { name: "value", type: "string", description: "Valor controlado" },
      { name: "defaultValue", type: "string", description: "Valor inicial" },
      { name: "onChange", type: "React.ChangeEventHandler<HTMLInputElement>", description: "Callback ao alterar" },
      {
        name: "variant",
        type: "'outline' | 'filled' | 'underline'",
        default: "'outline'",
        description: "Estilo do campo",
      },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do campo" },
      { name: "invalid", type: "boolean", default: "false", description: "Estado de erro" },
      { name: "hint", type: "string", description: "Texto auxiliar" },
      { name: "errorMessage", type: "string", description: "Mensagem de erro" },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilitar campo" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  // ── floating-menu
  {
    name: "floating-menu",
    title: "Floating Menu",
    group: "overlays",
    description: "Popover menu with trigger element and configurable placement and hover mode.",
    filePath: "src/components/ui/cn/floating-menu/FloatingMenu.tsx",
    props: [
      {
        name: "items",
        type: "FloatingMenuItem[]",
        required: true,
        description: "Itens do menu { id, label, icon?, intent?, disabled?, onClick? }",
      },
      { name: "trigger", type: "React.ReactNode", required: true, description: "Elemento que dispara o menu" },
      {
        name: "placement",
        type: "'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'left' | 'right'",
        default: "'bottom'",
        description: "Posição relativa ao trigger",
      },
      { name: "openOnHover", type: "boolean", default: "false", description: "Abrir ao passar o mouse" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── form
  {
    name: "form",
    title: "Form",
    group: "inputs",
    description: "React Hook Form context wiring — Form/FormField/FormItem/FormLabel/FormControl/FormMessage.",
    filePath: "src/components/ui/cn/form/Form.tsx",
    peerDeps: ["@/lib/utils", "react-hook-form", "@radix-ui/react-slot"],
    keywords: ["react-hook-form", "rhf", "validacao", "validation", "zod", "form context", "formfield", "formitem"],
    props: [
      {
        name: "Form",
        type: "FormProvider (react-hook-form)",
        description: "Alias direto de FormProvider — envolve o form inteiro com o objeto retornado por useForm()",
      },
      {
        name: "FormField",
        type: "<TFieldValues>(props: ControllerProps) => JSX.Element",
        description:
          "Wrapper de Controller — conecta 1 campo pelo `name` e disponibiliza contexto pro resto da família",
      },
      {
        name: "FormItem",
        type: "React.HTMLAttributes<HTMLDivElement>",
        description: "Container vertical de 1 campo (label + control + description + message)",
      },
      {
        name: "FormLabel",
        type: "React.LabelHTMLAttributes<HTMLLabelElement>",
        description: "Label com htmlFor automático; fica text-danger quando o campo tem erro",
      },
      {
        name: "FormControl",
        type: "React.ComponentPropsWithoutRef<typeof Slot>",
        description:
          "Injeta id/aria-describedby/aria-invalid no filho real via Slot (asChild) — envolver o Input/Select/etc",
      },
      {
        name: "FormDescription",
        type: "React.HTMLAttributes<HTMLParagraphElement>",
        description: "Texto de apoio — some automaticamente quando há erro (dá lugar ao FormMessage)",
      },
      {
        name: "FormMessage",
        type: "React.HTMLAttributes<HTMLParagraphElement>",
        description: "Mensagem de erro (de formState) ou children — não renderiza nada se ambos vazios",
      },
      {
        name: "useFormField",
        type: "() => { id, name, formItemId, formDescriptionId, formMessageId, ...fieldState }",
        description: "Hook pra qualquer filho customizado consultar o estado/ids do campo atual",
      },
    ],
  },
  // ── form-field
  {
    name: "form-field",
    title: "Form Field",
    group: "inputs",
    description: "Accessible form field wrapper with label, hint and error message slots.",
    filePath: "src/components/ui/cn/form-field/FormField.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Campo de entrada filho" },
      { name: "label", type: "string", description: "Label do campo" },
      { name: "hint", type: "string", description: "Texto de ajuda" },
      { name: "errorMessage", type: "string", description: "Mensagem de erro" },
      { name: "required", type: "boolean", default: "false", description: "Exibir asterisco de obrigatório" },
      { name: "htmlFor", type: "string", description: "ID do input associado" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  // ── hover-card
  {
    name: "headless-table",
    title: "Headless Table",
    group: "data",
    description:
      "Presentational shell over a @tanstack/react-table instance — sort/filter/paginate/select stay in your table state.",
    filePath: "src/components/ui/cn/headless-table/HeadlessTable.tsx",
    peerDeps: [
      "@/lib/utils",
      "@/components/ui/cn/table",
      "@/components/ui/cn/pagination",
      "@/components/ui/cn/select",
      "@tanstack/react-table",
    ],
    keywords: ["tanstack table", "react-table", "data table", "headless", "column visibility", "row selection"],
    props: [
      {
        name: "table",
        type: "Table<TRow> (@tanstack/react-table)",
        required: true,
        description: "Instância pronta de useReactTable() — todo estado mora nela, controlado pelo consumidor",
      },
      {
        name: "emptyMessage",
        type: "string",
        default: "'No results found.'",
        description: "Texto quando não há linhas",
      },
      {
        name: "actionBar",
        type: "(selectedRowIds: string[]) => React.ReactNode",
        default: "undefined",
        description: "Barra de ação acima da tabela, exibida quando há linhas selecionadas",
      },
      {
        name: "onRowClick",
        type: "(row: TRow) => void",
        default: "undefined",
        description: "Callback ao clicar numa linha",
      },
      { name: "stickyHeader", type: "boolean", default: "false", description: "Fixa o cabeçalho ao rolar" },
      { name: "striped", type: "boolean", default: "false", description: "Linhas zebradas" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Densidade de padding das células" },
      {
        name: "hideViewOptions",
        type: "boolean",
        default: "false",
        description: "Esconde o dropdown de visibilidade de coluna",
      },
      {
        name: "pageSizeOptions",
        type: "number[]",
        default: "[10, 20, 30, 50]",
        description: "Opções do seletor de linhas por página",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "hover-card",
    title: "Hover Card",
    group: "display",
    description: "Rich content popover that appears when hovering a trigger element.",
    filePath: "src/components/ui/cn/hover-card/HoverCard.tsx",
    props: [
      { name: "content", type: "React.ReactNode", required: true, description: "Conteúdo do popover" },
      { name: "children", type: "React.ReactElement", required: true, description: "Elemento trigger" },
      {
        name: "side",
        type: "'top' | 'bottom' | 'left' | 'right'",
        default: "'bottom'",
        description: "Lado do popover",
      },
      { name: "align", type: "'start' | 'center' | 'end'", default: "'center'", description: "Alinhamento" },
      { name: "openDelay", type: "number", default: "300", description: "Atraso para abrir (ms)" },
      { name: "closeDelay", type: "number", default: "200", description: "Atraso para fechar (ms)" },
      { name: "className", type: "string", description: "Classes CSS extras do popover" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras do popover" },
    ],
  },
  // ── icon-box
  {
    name: "icon-box",
    title: "Icon Box",
    group: "display",
    description: "Icon container with intent color, variant styling and optional title/description.",
    filePath: "src/components/ui/cn/icon-box/IconBox.tsx",
    props: [
      { name: "icon", type: "React.ReactNode", required: true, description: "Ícone a exibir" },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
        default: "'primary'",
        description: "Cor do intent",
      },
      { name: "variant", type: "'soft' | 'solid' | 'outline'", default: "'soft'", description: "Estilo visual" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do box" },
      { name: "title", type: "string", description: "Título abaixo do ícone" },
      { name: "description", type: "string", description: "Descrição abaixo do título" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── inline-edit
  {
    name: "inline-edit",
    title: "Inline Edit",
    group: "inputs",
    description: "Click-to-edit text field that toggles between view and edit mode in place.",
    filePath: "src/components/ui/cn/inline-edit/InlineEdit.tsx",
    props: [
      { name: "value", type: "string", required: true, description: "Valor atual" },
      {
        name: "onConfirm",
        type: "(value: string) => void",
        required: true,
        description: "Callback ao confirmar edição",
      },
      { name: "placeholder", type: "string", description: "Placeholder quando vazio" },
      { name: "multiline", type: "boolean", default: "false", description: "Permitir quebra de linha (textarea)" },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilitar edição" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  // ── input-group
  {
    name: "input-group",
    title: "Input Group",
    group: "inputs",
    description: "Input with attached prefix/suffix addons for icons, text or buttons.",
    filePath: "src/components/ui/cn/input-group/InputGroup.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Campo de input filho" },
      { name: "prefix", type: "React.ReactNode", description: "Adorno à esquerda do campo" },
      { name: "suffix", type: "React.ReactNode", description: "Adorno à direita do campo" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do grupo" },
      { name: "disabled", type: "boolean", default: "false", description: "Propaga disabled ao campo" },
      { name: "invalid", type: "boolean", default: "false", description: "Propaga estado de erro" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  // ── item
  {
    name: "item",
    title: "Item",
    group: "display",
    description:
      "Generic list-row primitive (Item/ItemGroup/ItemMedia/ItemContent/...) for notification, settings and search-result rows.",
    filePath: "src/components/ui/cn/item/Item.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["item group", "list row", "list-row", "item media", "item content"],
    props: [
      {
        name: "variant",
        type: "'default' | 'outline' | 'muted'",
        default: "'default'",
        description: "Estilo do fundo/borda",
      },
      { name: "size", type: "'default' | 'sm' | 'xs'", default: "'default'", description: "Densidade (padding/gap)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── kbd
  {
    name: "kbd",
    title: "Kbd",
    group: "display",
    description: "Stylized keyboard key badge with size/variant options and key-sequence + symbol mapping.",
    filePath: "src/components/ui/cn/kbd/Kbd.tsx",
    absorbs: ["shortcut-key"],
    keywords: ["shortcut", "shortcut-key", "shortcut key", "atalho", "sequence", "combo", "cmd", "ctrl"],
    props: [
      { name: "keys", type: "string[]", required: true, description: "Array de teclas a exibir (sequência)" },
      { name: "separator", type: "string", default: "'⌘'", description: "Separador entre teclas" },
      {
        name: "symbols",
        type: "boolean",
        default: "false",
        description: "Mapeia nomes de teclas especiais (cmd, shift, enter…) para símbolos e o resto para maiúsculas",
      },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do badge" },
      { name: "variant", type: "'default' | 'ghost' | 'solid'", default: "'default'", description: "Estilo visual" },
    ],
  },
  // ── keyboard-shortcuts
  {
    name: "keyboard-shortcuts",
    title: "Keyboard Shortcuts",
    group: "display",
    description: "Modal/sheet listing grouped keyboard shortcuts with their key combos.",
    filePath: "src/components/ui/cn/keyboard-shortcuts/KeyboardShortcuts.tsx",
    props: [
      {
        name: "groups",
        type: "ShortcutGroup[]",
        required: true,
        description: "Grupos de atalhos { title, shortcuts[] }",
      },
      { name: "isOpen", type: "boolean", required: true, description: "Estado de visibilidade do modal" },
      { name: "onClose", type: "() => void", required: true, description: "Callback ao fechar" },
      { name: "title", type: "string", default: "'Keyboard Shortcuts'", description: "Título do modal" },
    ],
  },
  // ── media-player
  {
    name: "media-player",
    title: "Media Player",
    group: "display",
    description: "Audio/video player card with controls, progress bar and artwork.",
    filePath: "src/components/ui/cn/media-player/MediaPlayer.tsx",
    props: [
      { name: "title", type: "string", description: "Título da mídia" },
      { name: "artist", type: "string", description: "Artista ou autoria" },
      { name: "cover", type: "string", description: "URL da capa/thumbnail" },
      { name: "src", type: "string", description: "URL da mídia" },
      { name: "type", type: "'audio' | 'video'", default: "'audio'", description: "Tipo de mídia" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  // ── metric-card
  {
    name: "metric-card",
    title: "Metric Card",
    group: "display",
    description: "KPI card with value, unit, trend indicator and optional mini sparkline.",
    filePath: "src/components/ui/cn/metric-card/MetricCard.tsx",
    props: [
      { name: "label", type: "string", required: true, description: "Label da métrica" },
      { name: "value", type: "string | number", required: true, description: "Valor principal" },
      { name: "unit", type: "string", description: "Unidade (%, $, etc.)" },
      { name: "trend", type: "'up' | 'down' | 'flat'", description: "Direção da tendência" },
      { name: "trendValue", type: "string", description: "Valor da variação (ex: '+12%')" },
      { name: "trendLabel", type: "string", description: "Período da variação (ex: 'vs last month')" },
      { name: "sparkline", type: "number[]", description: "Dados para o mini gráfico" },
      {
        name: "intent",
        type: "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
        description: "Cor do intent",
      },
      { name: "loading", type: "boolean", default: "false", description: "Exibir skeleton" },
      { name: "description", type: "string", description: "Texto descritivo extra" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── menubar
  {
    name: "menubar",
    title: "Menubar",
    group: "layout",
    description: "Desktop-style horizontal app menu bar (File/Edit/View) with click-and-hover-to-switch menus.",
    filePath: "src/components/ui/cn/menubar/Menubar.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    keywords: ["app menu", "menu bar", "menu-bar", "file edit view", "desktop menu"],
    props: [
      {
        name: "menus",
        type: "{ label: string; items: MenuEntry[]; disabled?: boolean }[]",
        required: true,
        description: "Menus da barra (mesmo tipo MenuEntry do DropdownMenu)",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── navigation-menu
  {
    name: "navigation-menu",
    title: "Navigation Menu",
    group: "layout",
    description: "Horizontal or vertical nav with nested items, icons and active highlighting.",
    filePath: "src/components/ui/cn/navigation-menu/NavigationMenu.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    props: [
      {
        name: "items",
        type: "NavigationMenuItem[]",
        required: true,
        description: "Itens de navegação { label, href?, icon?, badge?, disabled?, children? }",
      },
      { name: "activeHref", type: "string", description: "URL do item ativo" },
      {
        name: "orientation",
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        description: "Orientação do menu",
      },
      { name: "onNavigate", type: "(href: string) => void", description: "Callback de navegação" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  // ── note-card
  {
    name: "note-card",
    title: "Note Card",
    group: "display",
    description: "Sticky note card with color options, rotation and author/date metadata.",
    filePath: "src/components/ui/cn/note-card/NoteCard.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Conteúdo da nota" },
      {
        name: "color",
        type: "'yellow' | 'blue' | 'green' | 'pink' | 'purple' | 'orange'",
        default: "'yellow'",
        description: "Cor da nota",
      },
      { name: "rotate", type: "number", default: "0", description: "Rotação em graus" },
      { name: "author", type: "string", description: "Autor da nota" },
      { name: "date", type: "string", description: "Data formatada" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── notice-bar
  {
    name: "notice-bar",
    title: "Notice Bar",
    group: "feedback",
    description: "Full-width dismissible notification bar for system announcements.",
    filePath: "src/components/ui/cn/notice-bar/NoticeBar.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Conteúdo da barra" },
      {
        name: "intent",
        type: "'info' | 'success' | 'warning' | 'danger' | 'neutral'",
        default: "'info'",
        description: "Cor do intent",
      },
      { name: "dismissible", type: "boolean", default: "false", description: "Mostrar botão de fechar" },
      { name: "icon", type: "React.ReactNode", description: "Ícone opcional" },
      { name: "action", type: "{ label: string; onClick: () => void }", description: "Botão de ação" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── notification-bell
  {
    name: "notification-bell",
    title: "Notification Bell",
    group: "feedback",
    description: "Bell icon button with badge count and notification list dropdown.",
    filePath: "src/components/ui/cn/notification-bell/NotificationBell.tsx",
    props: [
      { name: "notifications", type: "Notification[]", description: "Lista de notificações" },
      { name: "onRead", type: "(id: string) => void", description: "Callback ao marcar como lida" },
      { name: "onReadAll", type: "() => void", description: "Callback ao marcar todas como lidas" },
      { name: "onDismiss", type: "(id: string) => void", description: "Callback ao descartar" },
      { name: "maxVisible", type: "number", default: "20", description: "Máximo de notificações visíveis" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro botão do sino" },
    ],
  },
  // ── number-input
  {
    name: "number-input",
    title: "Number Input",
    group: "inputs",
    description: "Numeric input with stepper buttons, min/max/step constraints and format support.",
    filePath: "src/components/ui/cn/number-input/NumberInput.tsx",
    props: [
      { name: "value", type: "number", description: "Valor controlado" },
      { name: "defaultValue", type: "number", description: "Valor inicial" },
      { name: "onChange", type: "(value: number) => void", description: "Callback ao alterar" },
      { name: "min", type: "number", description: "Valor mínimo" },
      { name: "max", type: "number", description: "Valor máximo" },
      { name: "step", type: "number", default: "1", description: "Incremento do stepper" },
      { name: "precision", type: "number", description: "Casas decimais" },
      { name: "format", type: "(value: number) => string", description: "Formatador de exibição" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do campo" },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilitar campo" },
      { name: "label", type: "string", description: "Label do campo" },
      { name: "errorMessage", type: "string", description: "Mensagem de erro" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  // ── onboarding-tour
  {
    name: "onboarding-tour",
    title: "Onboarding Tour",
    group: "feedback",
    description: "Step-by-step tooltip tour that highlights UI elements for new users.",
    filePath: "src/components/ui/cn/onboarding-tour/OnboardingTour.tsx",
    props: [
      {
        name: "steps",
        type: "TourStep[]",
        required: true,
        description: "Passos do tour { target, title, content, placement? }",
      },
      { name: "isOpen", type: "boolean", required: true, description: "Controla visibilidade" },
      { name: "onClose", type: "() => void", required: true, description: "Callback ao fechar" },
      { name: "onComplete", type: "() => void", description: "Callback ao completar todos os passos" },
    ],
  },
  // ── password-input
  {
    name: "password-input",
    title: "Password Input",
    group: "inputs",
    description: "Password field with show/hide toggle, optional strength meter and hints.",
    filePath: "src/components/ui/cn/password-input/PasswordInput.tsx",
    props: [
      { name: "value", type: "string", description: "Valor controlado" },
      { name: "defaultValue", type: "string", description: "Valor inicial" },
      { name: "onChange", type: "React.ChangeEventHandler<HTMLInputElement>", description: "Callback ao alterar" },
      { name: "placeholder", type: "string", description: "Placeholder do campo" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do campo" },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilitar campo" },
      { name: "invalid", type: "boolean", default: "false", description: "Estado de erro" },
      { name: "showStrength", type: "boolean", default: "false", description: "Exibir medidor de força" },
      { name: "hint", type: "string", description: "Texto de ajuda" },
      { name: "errorMessage", type: "string", description: "Mensagem de erro" },
      { name: "id", type: "string", description: "id do input (gerado automaticamente se ausente)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  // ── password-strength
  {
    name: "password-strength",
    title: "Password Strength",
    group: "display",
    description: "Visual strength meter with rule checklist for password validation.",
    filePath: "src/components/ui/cn/password-strength/PasswordStrength.tsx",
    props: [
      { name: "value", type: "string", required: true, description: "Senha a avaliar" },
      { name: "showRules", type: "boolean", default: "true", description: "Exibir checklist de regras" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── ping
  {
    name: "ping",
    title: "Ping",
    group: "display",
    description: "Animated status dot with intent colors and optional static/pulse modes.",
    filePath: "src/components/ui/cn/ping/Ping.tsx",
    props: [
      {
        name: "intent",
        type: "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
        default: "'primary'",
        description: "Cor do ponto",
      },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do ponto" },
      { name: "animate", type: "boolean", default: "true", description: "Ativar animação de pulso" },
      { name: "label", type: "string", description: "Nome acessível do ponto de status (leitor de tela)" },
      { name: "children", type: "React.ReactNode", description: "Conteúdo (o dot aparece como overlay)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  // ── pricing-card
  {
    name: "pricing-card",
    title: "Pricing Card",
    group: "display",
    description: "Single pricing plan card with feature list, CTA button and highlight option.",
    filePath: "src/components/ui/cn/pricing-card/PricingCard.tsx",
    props: [
      { name: "name", type: "string", required: true, description: "Nome do plano" },
      { name: "price", type: "string", required: true, description: "Preço formatado" },
      {
        name: "features",
        type: "PricingFeature[]",
        required: true,
        description: "Lista de features { label, included? }",
      },
      { name: "period", type: "string", default: "'/month'", description: "Período (ex: '/mês')" },
      { name: "description", type: "string", description: "Descrição do plano" },
      { name: "cta", type: "string", default: "'Get started'", description: "Texto do botão de ação" },
      { name: "onSelect", type: "() => void", description: "Callback ao clicar no CTA" },
      { name: "highlighted", type: "boolean", default: "false", description: "Destacar como plano recomendado" },
      { name: "badge", type: "string", description: "Badge no topo (ex: 'Mais Popular')" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro card" },
    ],
  },
  // ── squish-pricing-card
  {
    name: "squish-pricing-card",
    title: "Squish Pricing Card",
    group: "display",
    description:
      "Marketing pricing spotlight card with an elastic ('squishy') animated background shape revealed on hover.",
    filePath: "src/components/ui/cn/squish-pricing-card/SquishPricingCard.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    keywords: ["squish", "squishy", "pricing spotlight", "elastic", "bounce", "hover card", "landing pricing"],
    props: [
      { name: "label", type: "string", required: true, description: "Nome do tier (ex: 'Individual')" },
      { name: "price", type: "string", required: true, description: "Valor numérico, sem símbolo de moeda" },
      { name: "period", type: "string", default: "'Month'", description: "Sufixo após o preço" },
      { name: "description", type: "string", description: "Texto de apoio abaixo do preço" },
      { name: "cta", type: "string", required: true, description: "Texto do botão de ação" },
      { name: "onCtaClick", type: "() => void", description: "Callback ao clicar no CTA" },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'violet' | 'rose' | 'info'",
        default: "'primary'",
        description: "Cor sólida do card",
      },
      {
        name: "shape",
        type: "'orbit' | 'domino' | 'hive'",
        default: "'orbit'",
        description: "Forma animada de fundo revelada no hover",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro card" },
    ],
  },
  // ── progress-steps
  {
    name: "progress-steps",
    title: "Progress Steps",
    group: "display",
    description: "Linear step progress bar with step labels and size variants.",
    filePath: "src/components/ui/cn/progress-steps/ProgressSteps.tsx",
    props: [
      {
        name: "steps",
        type: "ProgressStep[]",
        required: true,
        description: "Array de { label, description?, status? }",
      },
      { name: "current", type: "number", required: true, description: "Índice do passo atual (0-based)" },
      { name: "orientation", type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "Orientação" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho dos indicadores" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  // ── quote-block
  {
    name: "quote-block",
    title: "Quote Block",
    group: "display",
    description: "Styled blockquote with variant options, author attribution and avatar.",
    filePath: "src/components/ui/cn/quote-block/QuoteBlock.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Texto da citação" },
      {
        name: "variant",
        type: "'default' | 'bordered' | 'filled' | 'minimal'",
        default: "'default'",
        description: "Estilo visual",
      },
      { name: "author", type: "string", description: "Nome do autor" },
      { name: "role", type: "string", description: "Cargo ou descrição do autor" },
      { name: "avatar", type: "string", description: "URL do avatar" },
      { name: "avatarFallback", type: "string", description: "Iniciais para o fallback" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── rating-input
  {
    name: "rating-input",
    title: "Rating Input",
    group: "inputs",
    description: "Star rating picker with custom icon, half-star and read-only support.",
    filePath: "src/components/ui/cn/rating-input/RatingInput.tsx",
    props: [
      { name: "value", type: "number", description: "Valor controlado" },
      { name: "defaultValue", type: "number", description: "Valor inicial" },
      { name: "onChange", type: "(value: number) => void", description: "Callback ao selecionar" },
      { name: "max", type: "number", default: "5", description: "Número máximo de estrelas" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho das estrelas" },
      { name: "icon", type: "React.ReactNode", default: "'★'", description: "Ícone da estrela preenchida" },
      { name: "emptyIcon", type: "React.ReactNode", default: "'☆'", description: "Ícone da estrela vazia" },
      { name: "showValue", type: "boolean", default: "false", description: "Exibir valor numérico" },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilitar interação" },
      { name: "readOnly", type: "boolean", default: "false", description: "Somente leitura" },
      { name: "label", type: "string", description: "Label do campo" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── read-more
  {
    name: "read-more",
    title: "Read More",
    group: "display",
    description: "Text truncator with expandable 'Read more / Read less' toggle.",
    filePath: "src/components/ui/cn/read-more/ReadMore.tsx",
    props: [
      { name: "children", type: "string", required: true, description: "Texto completo" },
      { name: "maxLength", type: "number", default: "150", description: "Caracteres visíveis antes do truncamento" },
      { name: "expandLabel", type: "string", default: "'Read more'", description: "Label para expandir" },
      { name: "collapseLabel", type: "string", default: "'Show less'", description: "Label para colapsar" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── receipt-card
  {
    name: "receipt-card",
    title: "Receipt Card",
    group: "display",
    description: "Receipt/invoice card with line items, subtotal, tax, discount and total.",
    filePath: "src/components/ui/cn/receipt-card/ReceiptCard.tsx",
    props: [
      { name: "total", type: "string | number", required: true, description: "Total final" },
      { name: "title", type: "string", description: "Título do recibo" },
      { name: "from", type: "string", description: "Remetente/vendedor" },
      { name: "to", type: "string", description: "Destinatário/comprador" },
      { name: "date", type: "Date | string", description: "Data do recibo" },
      { name: "items", type: "ReceiptLineItem[]", description: "Itens { label, value, highlight? }" },
      { name: "subtotal", type: "string | number", description: "Subtotal antes de impostos" },
      { name: "discount", type: "string | number", description: "Valor do desconto" },
      { name: "tax", type: "string | number", description: "Valor do imposto" },
      { name: "currency", type: "string", default: "'$'", description: "Símbolo da moeda" },
      { name: "status", type: "'paid' | 'pending' | 'cancelled'", description: "Status do recibo" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── ribbon
  {
    name: "ribbon",
    title: "Ribbon",
    group: "display",
    description: "Corner ribbon badge for card components with position and intent options.",
    filePath: "src/components/ui/cn/ribbon/Ribbon.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Conteúdo do card decorado" },
      { name: "label", type: "string", required: true, description: "Texto da faixa (ex: 'Novo')" },
      { name: "position", type: "'top-left' | 'top-right'", default: "'top-right'", description: "Posição da faixa" },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral'",
        default: "'primary'",
        description: "Cor da faixa",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── search-input
  {
    name: "search-input",
    title: "Search Input",
    group: "inputs",
    description: "Search field with magnifier icon, clear button, shortcut hint and loading state.",
    filePath: "src/components/ui/cn/search-input/SearchInput.tsx",
    props: [
      { name: "value", type: "string", description: "Valor controlado" },
      { name: "defaultValue", type: "string", description: "Valor inicial" },
      { name: "onChange", type: "(value: string) => void", description: "Callback ao digitar" },
      { name: "onSearch", type: "(value: string) => void", description: "Callback ao submeter (Enter)" },
      { name: "placeholder", type: "string", default: "'Search…'", description: "Placeholder" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do campo" },
      { name: "shortcut", type: "string", description: "Atalho de teclado exibido (ex: '⌘K')" },
      { name: "loading", type: "boolean", default: "false", description: "Exibir spinner de carregamento" },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilitar campo" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  // ── signature-pad
  {
    name: "signature-pad",
    title: "Signature Pad",
    group: "inputs",
    description: "Canvas-based free-hand signature capture with save and clear actions.",
    filePath: "src/components/ui/cn/signature-pad/SignaturePad.tsx",
    props: [
      { name: "width", type: "number", default: "400", description: "Largura do canvas (px)" },
      { name: "height", type: "number", default: "160", description: "Altura do canvas (px)" },
      { name: "lineWidth", type: "number", default: "2", description: "Espessura do traço" },
      {
        name: "color",
        type: "string",
        default: "undefined",
        description: "Cor do traço (padrão: acompanha o tema via --ks-text)",
      },
      { name: "backgroundColor", type: "string", default: "'transparent'", description: "Cor de fundo do canvas" },
      { name: "onSave", type: "(dataUrl: string) => void", description: "Callback ao salvar (base64 PNG)" },
      { name: "onClear", type: "() => void", description: "Callback ao limpar" },
      { name: "saveLabel", type: "string", default: "'Save'", description: "Texto do botão de salvar" },
      { name: "clearLabel", type: "string", default: "'Clear'", description: "Texto do botão de limpar" },
      { name: "placeholder", type: "string", default: "'Sign here'", description: "Texto exibido no canvas vazio" },
      { name: "readOnly", type: "boolean", default: "false", description: "Somente visualização" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  // ── sortable-list
  {
    name: "sortable-list",
    title: "Sortable List",
    group: "layout",
    description: "Drag-and-drop reorderable list with a keyboard-accessible handle (arrow keys/Home/End).",
    filePath: "src/components/ui/cn/sortable-list/SortableList.tsx",
    props: [
      { name: "items", type: "SortableItem[]", required: true, description: "Array de { id, content } para ordenar" },
      { name: "onChange", type: "(items: SortableItem[]) => void", description: "Callback após reordenar" },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilitar arrasto e o grip por teclado" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── split-button
  {
    name: "split-button",
    title: "Split Button",
    group: "inputs",
    description: "Button with a primary action and a secondary dropdown for alternate actions.",
    filePath: "src/components/ui/cn/split-button/SplitButton.tsx",
    peerDeps: ["@/lib/utils", "@/lib/motion", "motion"],
    props: [
      { name: "label", type: "string", required: true, description: "Texto do botão principal" },
      { name: "onClick", type: "() => void", required: true, description: "Ação do botão principal" },
      {
        name: "options",
        type: "SplitButtonOption[]",
        required: true,
        description: "Ações alternativas { label, onClick, disabled? }",
      },
      {
        name: "intent",
        type: "'primary' | 'secondary' | 'neutral' | 'danger'",
        default: "'primary'",
        description: "Cor do botão",
      },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do botão" },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilitar botão" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  // ── stats-card
  {
    name: "stats-card",
    title: "Stats Card",
    group: "display",
    description: "Multi-stat grid card with configurable column count.",
    filePath: "src/components/ui/cn/stats-card/StatsCard.tsx",
    props: [
      {
        name: "stats",
        type: "StatItem[]",
        required: true,
        description: "Array de { label, value, change?, trend?, icon? }",
      },
      { name: "cols", type: "2 | 3 | 4", default: "3", description: "Número de colunas" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── tag
  {
    name: "tag",
    title: "Tag",
    group: "display",
    description: "Inline label with intent colors, appearance variants and removable option.",
    filePath: "src/components/ui/cn/tag/Tag.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Texto ou conteúdo da tag" },
      {
        name: "intent",
        type: "'primary' | 'info' | 'success' | 'warning' | 'danger' | 'neutral'",
        default: "'neutral'",
        description: "Cor do intent",
      },
      { name: "appearance", type: "'soft' | 'solid' | 'outline'", default: "'soft'", description: "Estilo visual" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho" },
      { name: "icon", type: "React.ReactNode", description: "Ícone à esquerda" },
      { name: "removable", type: "boolean", default: "false", description: "Exibir botão de remover" },
      { name: "onRemove", type: "() => void", description: "Callback ao remover" },
      { name: "onClick", type: "() => void", description: "Torna a tag clicável" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── tag-cloud
  {
    name: "tag-cloud",
    title: "Tag Cloud",
    group: "display",
    description: "Word cloud with size weight scaling and optional random rotation.",
    filePath: "src/components/ui/cn/tag-cloud/TagCloud.tsx",
    props: [
      {
        name: "items",
        type: "TagCloudItem[]",
        required: true,
        description: "Array de { label, weight, intent?, href? }",
      },
      { name: "minSize", type: "number", default: "12", description: "Tamanho mínimo de fonte em px" },
      { name: "maxSize", type: "number", default: "28", description: "Tamanho máximo de fonte em px" },
      { name: "randomRotate", type: "boolean", default: "false", description: "Rotação aleatória nas tags" },
      { name: "onClick", type: "(item: TagCloudItem) => void", description: "Callback ao clicar em uma tag" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── tag-input
  {
    name: "tag-input",
    title: "Tag Input",
    group: "inputs",
    description: "Input that creates and removes inline tag chips on Enter or delimiter.",
    filePath: "src/components/ui/cn/tag-input/TagInput.tsx",
    props: [
      { name: "value", type: "string[]", description: "Tags controladas" },
      { name: "defaultValue", type: "string[]", description: "Tags iniciais" },
      { name: "onChange", type: "(tags: string[]) => void", description: "Callback ao alterar tags" },
      { name: "placeholder", type: "string", description: "Placeholder do campo de entrada" },
      { name: "max", type: "number", description: "Número máximo de tags" },
      { name: "allowDuplicates", type: "boolean", default: "false", description: "Permitir tags duplicadas" },
      { name: "delimiter", type: "string | RegExp", default: "','", description: "Caractere que cria uma nova tag" },
      { name: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Tamanho do campo" },
      { name: "disabled", type: "boolean", default: "false", description: "Desabilitar campo" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  // ── terminal-block
  {
    name: "terminal-block",
    title: "Terminal Block",
    group: "display",
    description: "Styled terminal window with colored output lines and optional typing animation.",
    filePath: "src/components/ui/cn/terminal-block/TerminalBlock.tsx",
    props: [
      {
        name: "lines",
        type: "TerminalLine[]",
        required: true,
        description: "Linhas { text, type?: 'command'|'output'|'error'|'success' }",
      },
      { name: "title", type: "string", default: "'Terminal'", description: "Título da janela" },
      { name: "animate", type: "boolean", default: "false", description: "Animar digitação sequencial" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  // ── text-editor
  {
    name: "text-editor",
    title: "Text Editor",
    group: "inputs",
    description: "Rich text editor with formatting toolbar (bold, italic, lists, etc.).",
    filePath: "src/components/ui/cn/text-editor/TextEditor.tsx",
    props: [
      { name: "value", type: "string", description: "HTML controlado" },
      { name: "defaultValue", type: "string", description: "HTML inicial" },
      { name: "onChange", type: "(html: string) => void", description: "Callback ao alterar conteúdo" },
      { name: "placeholder", type: "string", description: "Placeholder quando vazio" },
      {
        name: "ariaLabel",
        type: "string",
        description: "Nome acessível da região editável (leitor de tela); usa `placeholder` por padrão",
      },
      { name: "minHeight", type: "number", default: "140", description: "Altura mínima do editor (px)" },
      { name: "disabled", type: "boolean", default: "false", description: "Somente leitura" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  // ── timeline-progress
  {
    name: "timeline-progress",
    title: "Timeline Progress",
    group: "display",
    description: "Vertical or horizontal timeline showing step completion with connecting lines.",
    filePath: "src/components/ui/cn/timeline-progress/TimelineProgress.tsx",
    props: [
      {
        name: "steps",
        type: "TimelineProgressStep[]",
        required: true,
        description: "Passos { id, label, description?, status: 'completed'|'current'|'upcoming'|'error', icon? }",
      },
      {
        name: "orientation",
        type: "'vertical' | 'horizontal'",
        default: "'vertical'",
        description: "Orientação da timeline",
      },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── tree-view
  {
    name: "tree-view",
    title: "Tree View",
    group: "data",
    description: "Hierarchical tree navigator with expand/collapse, selection and keyboard navigation.",
    filePath: "src/components/ui/cn/tree-view/TreeView.tsx",
    props: [
      {
        name: "nodes",
        type: "TreeNode[]",
        required: true,
        description: "Array de nós { id, label, children?, icon? }",
      },
      { name: "selected", type: "string", description: "ID do nó selecionado (controlado)" },
      { name: "expanded", type: "string[]", description: "IDs dos nós expandidos (controlado)" },
      { name: "defaultExpanded", type: "string[]", description: "IDs expandidos por padrão" },
      { name: "onSelect", type: "(id: string, node: TreeNode) => void", description: "Callback ao selecionar nó" },
      { name: "onExpand", type: "(expanded: string[]) => void", description: "Callback ao expandir/colapsar" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── vertical-nav
  {
    name: "vertical-nav",
    title: "Vertical Nav",
    group: "layout",
    description: "Vertical sidebar navigation with icon support and active item highlighting.",
    filePath: "src/components/ui/cn/vertical-nav/VerticalNav.tsx",
    props: [
      {
        name: "items",
        type: "NavItem[]",
        required: true,
        description: "Itens { id, label, icon?, badge?, href?, disabled?, children? }",
      },
      { name: "activeId", type: "string", description: "ID do item ativo" },
      { name: "onSelect", type: "(id: string) => void", description: "Callback ao selecionar item" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "React.CSSProperties", description: "Estilos inline extras" },
    ],
  },
  // ── window-frame
  {
    name: "window-frame",
    title: "Window Frame",
    group: "display",
    description: "Decorative browser/app window chrome wrapper with macOS or browser variants.",
    filePath: "src/components/ui/cn/window-frame/WindowFrame.tsx",
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Conteúdo da janela" },
      {
        name: "variant",
        type: "'macos' | 'windows' | 'minimal'",
        default: "'macos'",
        description: "Estilo da moldura",
      },
      { name: "title", type: "string", description: "Título na barra da janela" },
      { name: "url", type: "string", description: "URL exibida (barra de endereço, macos/windows)" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline pro container" },
    ],
  },
  {
    name: "chart",
    title: "Chart",
    group: "charts",
    description:
      "Super gráfico: uma entrada que despacha por `type` para line/area/bar/donut/pie/radar/radial-bar/funnel/sparkline.",
    filePath: "src/components/ui/cn/chart/Chart.tsx",
    // NAO usar `absorbs` aqui: ao contrario do padrao normal (Super absorve wrappers
    // finos que so delegam pra ele — Select/Combobox, DatePicker/Calendar), aqui e o
    // OPOSTO — LineChart/AreaChart/BarChart/etc SAO as implementacoes reais e completas
    // (cada uma com seu proprio arquivo, demo, props, testes), e Chart e so um dispatcher
    // de conveniencia construido POR CIMA delas (ver docstring de Chart.tsx). Marcar como
    // absorbs escondia os 8 tipos de chart inteiros da sidebar e da listagem de grupo —
    // achado na auditoria de organizacao da sidebar, 2026-08-30.
    keywords: [
      "grafico",
      "line",
      "area",
      "bar",
      "donut",
      "pie",
      "radar",
      "radial",
      "radial bar",
      "funnel",
      "sparkline",
      "chart",
    ],
    variants: [
      { prop: "type", value: "line", label: "Line", status: "stable", aliases: ["line chart", "line-chart", "linha"] },
      { prop: "type", value: "area", label: "Area", status: "stable", aliases: ["area chart", "area-chart"] },
      { prop: "type", value: "bar", label: "Bar", status: "stable", aliases: ["bar chart", "bar-chart", "barra"] },
      {
        prop: "type",
        value: "donut",
        label: "Donut",
        status: "stable",
        aliases: ["donut chart", "donut-chart"],
      },
      {
        prop: "type",
        value: "pie",
        label: "Pie",
        status: "stable",
        aliases: ["pie chart", "pie-chart", "pizza"],
      },
      {
        prop: "type",
        value: "radar",
        label: "Radar",
        status: "stable",
        aliases: ["radar chart", "radar-chart", "spider"],
      },
      {
        prop: "type",
        value: "radial-bar",
        label: "Radial Bar",
        status: "stable",
        aliases: ["radial chart", "radial-chart", "radial bar chart", "radial-bar-chart"],
      },
      {
        prop: "type",
        value: "funnel",
        label: "Funnel",
        status: "stable",
        aliases: ["funnel chart", "funnel-chart", "funil"],
      },
      { prop: "type", value: "sparkline", label: "Sparkline", status: "stable", aliases: ["sparkline", "mini chart"] },
    ],
    props: [
      {
        name: "type",
        type: "'line' | 'area' | 'bar' | 'donut' | 'pie' | 'radar' | 'radial-bar' | 'funnel' | 'sparkline'",
        default: "'line'",
        description: "Tipo do gráfico; despacha para o renderer correspondente. As demais props variam conforme o tipo",
      },
      {
        name: "series",
        type: "LineChartSeries[] | AreaChartSeries[] | RadarSeries[]",
        default: "undefined",
        description: "Séries de dados (tipos line, area e radar)",
      },
      {
        name: "data",
        type: "number[] | AreaChartDataPoint[] | BarChartItem[]",
        default: "undefined",
        description: "Dados: pontos por área, itens { label, value, color? } (bar) ou números (sparkline)",
      },
      {
        name: "segments",
        type: "DonutSegment[]",
        default: "undefined",
        description: "type='donut': segmentos { label, value, color? }",
      },
      {
        name: "stages",
        type: "FunnelStage[]",
        default: "undefined",
        description: "type='funnel': estágios { label, value, color? }",
      },
      {
        name: "axes",
        type: "RadarAxis[]",
        default: "undefined",
        description: "type='radar': eixos { label, max? }",
      },
      {
        name: "labels",
        type: "string[]",
        default: "undefined",
        description: "type='line': rótulos do eixo X",
      },
      {
        name: "sparklineType",
        type: "'line' | 'bar' | 'area'",
        default: "'line'",
        description: "type='sparkline': subtipo do mini-gráfico",
      },
      {
        name: "height",
        type: "number",
        default: "undefined",
        description: "Altura do gráfico em px (line, area, bar, funnel, sparkline)",
      },
      {
        name: "showLegend",
        type: "boolean",
        default: "undefined",
        description: "Exibe a legenda (line, area, donut, radar)",
      },
    ],
  },
  {
    name: "text-effect",
    title: "Text Effect",
    group: "display",
    description:
      "Super texto animado: uma entrada que despacha por `effect` para typewriter/morph/gradient/number/shine/wave.",
    filePath: "src/components/ui/cn/text-effect/TextEffect.tsx",
    // NAO usar `absorbs` aqui: mesmo caso de `chart` (ver comentario la) -- TextEffect.tsx
    // e um dispatcher fino POR CIMA de Typewriter/MorphingText/TextGradient/AnimatedNumber/
    // TextShine/TextWave (docstring de TextEffect.tsx diz "The individual components remain
    // importable (backward-compat)"), e nenhum dos 6 delega pra TextEffect -- sao
    // implementacoes reais e independentes. Marcar como absorbs escondia os 6 inteiros da
    // sidebar e da listagem de grupo. Achado na varredura completa de organizacao, 2026-08-30.
    keywords: [
      "typewriter",
      "morphing",
      "morph",
      "gradient",
      "animated number",
      "contador",
      "texto animado",
      "shine",
      "shiny text",
      "wave",
      "shimmer",
    ],
    variants: [
      {
        prop: "effect",
        value: "typewriter",
        label: "Typewriter",
        status: "stable",
        aliases: ["typewriter", "digitando"],
      },
      {
        prop: "effect",
        value: "morph",
        label: "Morphing",
        status: "stable",
        aliases: ["morphing text", "morphing-text", "morph"],
      },
      {
        prop: "effect",
        value: "gradient",
        label: "Gradient",
        status: "stable",
        aliases: ["text gradient", "text-gradient", "gradiente"],
      },
      {
        prop: "effect",
        value: "number",
        label: "Animated number",
        status: "stable",
        aliases: ["animated number", "animated-number", "contador"],
      },
      {
        prop: "effect",
        value: "shine",
        label: "Shine",
        status: "stable",
        aliases: ["text shine", "text-shine", "shiny text", "brilho"],
      },
      {
        prop: "effect",
        value: "wave",
        label: "Wave",
        status: "stable",
        aliases: ["text wave", "text-wave", "shimmer wave"],
      },
    ],
    props: [
      {
        name: "effect",
        type: "'typewriter' | 'morph' | 'gradient' | 'number' | 'shine' | 'wave'",
        default: "'typewriter'",
        description:
          "Tipo de efeito; despacha para o renderer correspondente. As demais props variam conforme o efeito",
      },
      {
        name: "texts",
        type: "string[]",
        default: "undefined",
        description: "effect='typewriter': frases digitadas em sequência",
      },
      {
        name: "words",
        type: "string[]",
        default: "undefined",
        description: "effect='morph': palavras alternadas com transição de morph",
      },
      {
        name: "value",
        type: "number",
        default: "undefined",
        description: "effect='number': valor numérico animado a partir do anterior",
      },
      {
        name: "children",
        type: "ReactNode",
        default: "undefined",
        description: "effect='gradient': texto preenchido com o gradiente",
      },
      {
        name: "from",
        type: "string",
        default: "'var(--ks-violet)'",
        description: "effect='gradient': cor inicial do gradiente",
      },
      {
        name: "to",
        type: "string",
        default: "'var(--ks-rose)'",
        description: "effect='gradient': cor final do gradiente",
      },
      {
        name: "animate",
        type: "boolean",
        default: "false",
        description: "effect='gradient': anima o fluxo do gradiente continuamente",
      },
      {
        name: "speed",
        type: "number",
        default: "60",
        description: "effect='typewriter': velocidade de digitação em ms por caractere",
      },
      {
        name: "interval",
        type: "number",
        default: "2500",
        description: "effect='morph': intervalo entre trocas de palavra em ms",
      },
      {
        name: "duration",
        type: "number",
        default: "800",
        description: "effect='number': duração da animação em ms (também usado por effect='shine'/'wave', em segundos)",
      },
      {
        name: "staggerDelay",
        type: "number",
        default: "0.05",
        description: "effect='wave': atraso entre o pulso de um caractere e o do próximo, em segundos",
      },
    ],
  },
  // ── backgrounds ──────────────────────────────────────────────────────────
  {
    name: "dark-gradient-background",
    title: "Dark Gradient Background",
    group: "backgrounds",
    description:
      "Full-bleed dark radial gradient backdrop with diagonal light streaks, grain texture and dot pattern overlay.",
    filePath: "src/components/ui/cn/dark-gradient-background/DarkGradientBackground.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["gradient background", "dark hero", "backdrop", "fundo escuro", "radial gradient", "grain", "noise"],
    props: [
      { name: "children", type: "React.ReactNode", description: "Conteúdo sobreposto ao fundo" },
      { name: "streakColor", type: "string", default: "'var(--ks-info)'", description: "Cor dos feixes diagonais" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline extras" },
    ],
  },
  {
    name: "warp-background",
    title: "Warp Background",
    group: "backgrounds",
    description: "3D grid backdrop with animated rainbow light beams shooting from the edges (hyperspace effect).",
    filePath: "src/components/ui/cn/warp-background/WarpBackground.tsx",
    peerDeps: ["@/lib/utils", "motion"],
    keywords: ["warp", "hyperspace", "3d grid", "beams", "grade 3d", "feixes de luz", "backdrop"],
    props: [
      { name: "children", type: "React.ReactNode", required: true, description: "Conteúdo sobreposto ao fundo" },
      { name: "perspective", type: "number", default: "100", description: "Perspectiva 3D em px" },
      { name: "beamsPerSide", type: "number", default: "3", description: "Quantidade de feixes por lado" },
      { name: "beamSize", type: "number", default: "5", description: "Tamanho de cada célula da grade (%)" },
      { name: "beamDelayMin", type: "number", default: "0", description: "Atraso mínimo antes de repetir, em s" },
      { name: "beamDelayMax", type: "number", default: "3", description: "Atraso máximo antes de repetir, em s" },
      { name: "beamDuration", type: "number", default: "3", description: "Duração da subida do feixe, em s" },
      { name: "gridColor", type: "string", default: "'var(--ks-rule)'", description: "Cor das linhas da grade" },
      { name: "className", type: "string", description: "Classes CSS extras" },
    ],
  },
  {
    name: "balloon-background",
    title: "Balloon Background",
    group: "backgrounds",
    description: "Floating balloons with string physics that pop into particles when the cursor gets close.",
    filePath: "src/components/ui/cn/balloon-background/BalloonBackground.tsx",
    peerDeps: ["@/lib/utils"],
    keywords: ["balloon", "balao", "confete", "canvas", "particulas", "party", "celebration", "backdrop"],
    props: [
      { name: "children", type: "React.ReactNode", description: "Conteúdo sobreposto ao fundo" },
      { name: "balloonCount", type: "number", default: "30", description: "Quantos balões flutuam ao mesmo tempo" },
      {
        name: "colors",
        type: "BalloonColorSet[]",
        description: "Paleta de cores { base, light, dark } sorteada por balão",
      },
      { name: "width", type: "string | number", default: "'100%'", description: "Largura do container" },
      { name: "height", type: "string | number", default: "480", description: "Altura do container" },
      { name: "className", type: "string", description: "Classes CSS extras" },
      { name: "style", type: "CSSProperties", description: "Estilos inline extras" },
    ],
  },
];

export function getComponent(group: string, name: string): CnComponentMeta | undefined {
  return CN_REGISTRY.find((c) => c.group === group && c.name === name);
}

/** Look up a component by its unique name (across all groups). */
export function getComponentByName(name: string): CnComponentMeta | undefined {
  return CN_REGISTRY.find((c) => c.name === name);
}

/** A selectable variant of a Super component, resolved from its `absorbs` list. */
export interface ResolvedVariant {
  /** Absorbed component name (the `?v=` value); empty for the base Super. */
  name: string;
  label: string;
  /** Group of the absorbed component (its demo/props live here). */
  group: CnGroup;
  isBase: boolean;
}

/**
 * Variant chips for a Super's docs page: the base component first, then one per
 * absorbed component (resolved to its real title/group, so its demo + props show).
 */
export function getResolvedVariants(meta: CnComponentMeta): ResolvedVariant[] {
  const base: ResolvedVariant = { name: "", label: meta.title, group: meta.group, isBase: true };
  const absorbed = (meta.absorbs ?? [])
    .map((n) => {
      const cm = getComponentByName(n);
      return cm ? ({ name: n, label: cm.title, group: cm.group, isBase: false } as ResolvedVariant) : undefined;
    })
    .filter((v): v is ResolvedVariant => v !== undefined);
  return [base, ...absorbed];
}

export function getGroup(id: string): CnGroupMeta | undefined {
  return CN_GROUPS.find((g) => g.id === id);
}

/**
 * Components shown on a group's listing page (`/cn/[group]`). Filters out names
 * absorbed by a Super component — same rule as `getVisibleComponents()` (sidebar) —
 * so the two never diverge. Achado da auditoria de showcase (2026-08-30): antes
 * disso, a listagem de grupo mostrava cards pra nomes absorvidos (Combobox,
 * Gauge, SkillBar, ContextMenu...) que a sidebar não linkava em lugar nenhum.
 */
export function getComponentsByGroup(group: string): CnComponentMeta[] {
  const absorbed = getAbsorbedNames();
  return CN_REGISTRY.filter((c) => c.group === group && !absorbed.has(c.name));
}

export function generateStaticComponentParams() {
  return CN_REGISTRY.map((c) => ({ group: c.group, component: c.name }));
}

/* ── Visibility (sidebar nav) ─────────────────────────────────────────────
 * Names absorbed by a Super component are hidden from the sidebar navigation
 * but remain fully searchable via buildSearchIndex().
 */

/** Set of legacy component names absorbed by some Super component. */
export function getAbsorbedNames(): Set<string> {
  const set = new Set<string>();
  for (const c of CN_REGISTRY) c.absorbs?.forEach((n) => set.add(n));
  return set;
}

/** Components shown in the sidebar nav (excludes absorbed legacy names). */
export function getVisibleComponents(): CnComponentMeta[] {
  const absorbed = getAbsorbedNames();
  return CN_REGISTRY.filter((c) => !absorbed.has(c.name));
}

/* ── Search index ─────────────────────────────────────────────────────────
 * Comprehensive (not exact) search: flattens every component into one entry
 * per component + one per variant. Each entry carries a `haystack` string
 * concatenating name, legacy names, title, description, group, prop names,
 * variant values/labels/aliases and keywords. Consumers (sidebar + header)
 * match against `haystack` with substring/token/fuzzy logic.
 */

export type CnSearchKind = "component" | "variant";

export interface CnSearchEntry {
  /** Owning component. */
  component: CnComponentMeta;
  kind: CnSearchKind;
  /** Display label (component title, or "Title · Variant"). */
  label: string;
  /** Route, with variant query string when kind === "variant". */
  href: string;
  /** Lowercased searchable blob. */
  haystack: string;
  /** Present when kind === "variant". */
  variant?: CnVariantMeta;
  status: CnStatus;
}

function variantHref(c: CnComponentMeta, v: CnVariantMeta): string {
  return `/cn/${c.group}/${c.name}?${encodeURIComponent(v.prop)}=${encodeURIComponent(v.value)}`;
}

/** Build the flat search index used by both the sidebar and header search. */
export function buildSearchIndex(): CnSearchEntry[] {
  const groupLabel = (id: string) => CN_GROUPS.find((g) => g.id === id)?.label ?? id;
  const entries: CnSearchEntry[] = [];

  for (const c of CN_REGISTRY) {
    const propNames = (c.props ?? []).map((p) => p.name).join(" ");
    const componentHay = [
      c.name,
      c.title,
      c.description,
      c.group,
      groupLabel(c.group),
      (c.absorbs ?? []).join(" "),
      (c.keywords ?? []).join(" "),
      propNames,
      (c.variants ?? []).map((v) => `${v.value} ${v.label} ${(v.aliases ?? []).join(" ")}`).join(" "),
    ]
      .join(" ")
      .toLowerCase();

    entries.push({
      component: c,
      kind: "component",
      label: c.title,
      href: `/cn/${c.group}/${c.name}`,
      haystack: componentHay,
      status: c.status ?? "stable",
    });

    for (const v of c.variants ?? []) {
      const variantHay = [c.name, c.title, v.prop, v.value, v.label, (v.aliases ?? []).join(" "), v.note ?? ""]
        .join(" ")
        .toLowerCase();

      entries.push({
        component: c,
        kind: "variant",
        label: `${c.title} · ${v.label}`,
        href: variantHref(c, v),
        haystack: variantHay,
        variant: v,
        status: v.status,
      });
    }
  }

  return entries;
}

/** Tokenized substring match: every whitespace token of `query` must appear in `haystack`. */
export function matchesSearch(haystack: string, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return q.split(/\s+/).every((tok) => haystack.includes(tok));
}

/** Run the index against a query, components ranked before variants. */
export function searchComponents(query: string, index: CnSearchEntry[] = buildSearchIndex()): CnSearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits = index.filter((e) => matchesSearch(e.haystack, q));
  return hits.sort((a, b) => {
    // exact name/title first
    const aExact = a.label.toLowerCase() === q || a.component.name === q ? 0 : 1;
    const bExact = b.label.toLowerCase() === q || b.component.name === q ? 0 : 1;
    if (aExact !== bExact) return aExact - bExact;
    // components before variants
    if (a.kind !== b.kind) return a.kind === "component" ? -1 : 1;
    return a.label.localeCompare(b.label);
  });
}
