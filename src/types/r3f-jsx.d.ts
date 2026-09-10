// ─────────────────────────────────────────────────────────────────────────────
// Augmentação global de JSX do React Three Fiber — ISOLADA de propósito.
//
// `@react-three/fiber@9` publica esta mesma augmentação dentro de
// `dist/.../three-types.d.ts` como `declare module 'react' { namespace JSX {
// interface IntrinsicElements extends ThreeElements {} } }`. Num app que usa
// componentes polimórficos (`motion.div`, `<Icon>` do lucide, radix `<Slot>`,
// qualquer `<Component as={...} />` tipado com `React.ElementType`), adicionar
// os ~40 elementos three (`<mesh>`, `<group>`, `<ambientLight>`…) ao
// `JSX.IntrinsicElements` GLOBAL colapsa a resolução de props desses
// componentes: a prop precisa ser válida pra TODOS os membros da união de
// elementos, e `<mesh>` não tem `className` → `string & never` → `never`.
// Resultado: ~50 erros de `tsc --noEmit` em arquivos que não têm nada a ver
// com 3D. `next build` tolera (pula validação de tipo), o gate do repo não.
//
// Por isso este arquivo NÃO é carregado pelo `tsconfig.json` principal
// (está no `exclude` de lá). Só o `tsconfig.r3f.json` o inclui, e esse passe
// typecheca EXCLUSIVAMENTE os componentes que de fato importam
// `@react-three/fiber` (`src/components/ui/cn/canvas-reveal-effect/**`,
// `src/components/ui/cn/3d-globe/**`). Esses arquivos usam só `<div>` wrapper
// + `<Canvas><mesh>…`, sem polimorfismo, então a augmentation aqui é inócua.
//
// Consumo pelo programa principal (`_showcase.tsx`, site) é via shim
// `src/components/r3f/<slug>.d.ts` (tipos) + `.js` (re-export runtime) — ver
// `src/components/r3f/README.md`.
// ─────────────────────────────────────────────────────────────────────────────
import type { ThreeElements } from "@react-three/fiber";

declare module "react" {
  namespace JSX {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- é o formato exato da augmentation do R3F: herda todo o ThreeElements sem adicionar membro
    interface IntrinsicElements extends ThreeElements {}
  }
}
