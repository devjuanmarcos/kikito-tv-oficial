# `src/components/r3f/` — shims de fronteira pros componentes 3D

Componentes que importam `@react-three/fiber` (`canvas-reveal-effect`, `3d-globe`,
e a "leva de componentes 3D" futura) **não podem** entrar no programa do
`tsconfig.json` principal: o R3F v9 augmenta `JSX.IntrinsicElements` global e isso
colapsa a resolução de props de todo componente polimórfico do app
(`motion.div`, `<Icon>`, radix `<Slot>`, `as?: ElementType`) — ~50 erros
fantasma de `tsc --noEmit` em arquivos sem relação com 3D. Ver
`src/types/r3f-jsx.d.ts` pro mecanismo completo.

## Como funciona

Cada componente 3D tem, aqui, um par:

| Arquivo       | Quem lê                           | Conteúdo                                                   |
| ------------- | --------------------------------- | ---------------------------------------------------------- |
| `<slug>.d.ts` | `tsc` (programa principal)        | Tipos escritos à mão — `FC<Props>` + a interface de props. |
| `<slug>.js`   | bundler (Next/webpack) em runtime | `export { X } from "@/components/ui/cn/<slug>";`           |

Na resolução de módulo do TS, `.d.ts` tem precedência sobre `.js`, então o
`import "@/components/r3f/<slug>"` de um arquivo do programa principal
(hoje só `_showcase.tsx`) enxerga **apenas** o `.d.ts` — o closure de import do
R3F nunca é puxado. O bundler ignora `.d.ts` e resolve o `.js`, que re-exporta
o componente real de `src/components/ui/cn/<slug>/`.

O `.js` está no `exclude` do `tsconfig.json` (`src/components/r3f/**/*.js`) —
não é typechecado por ninguém, é trivial demais pra precisar.

## Onde o componente real é typechecado

`tsconfig.r3f.json` — passe isolado que inclui só
`src/components/ui/cn/{canvas-reveal-effect,3d-globe}/**` + `src/types/r3f-jsx.d.ts`.
Roda via `pnpm typecheck` (que encadeia os dois passes). Nesses arquivos só tem
`<div>` wrapper + `<Canvas><mesh>…`, sem polimorfismo, então a augmentation
global do R3F é inócua ali.

## Adicionando um componente 3D novo

1. Componente real em `src/components/ui/cn/<slug>/` — estrutura normal
   (`<Pascal>.tsx`, `<slug>.types.ts`, `index.ts`). O `registry:build` varre
   igual a qualquer outro; o consumidor do `npx kikitocn add` recebe a fonte real.
2. `tsconfig.json` `exclude`: adicionar `src/components/ui/cn/<slug>/**`.
3. `tsconfig.r3f.json` `include`: adicionar os globs `**/*.ts` e `**/*.tsx` do dir.
4. Criar `src/components/r3f/<slug>.d.ts` (tipos à mão) + `src/components/r3f/<slug>.js`
   (re-export runtime).
5. `_showcase.tsx` e qualquer outro consumidor do programa principal importam de
   `@/components/r3f/<slug>` — **nunca** de `@/components/ui/cn/<slug>` direto.
