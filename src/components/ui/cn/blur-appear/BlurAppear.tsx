"use client";
/**
 * BlurAppear — wrapper que faz `children` entrar com blur+fade+leve slide
 * vertical ao MONTAR (não ao rolar pra dentro da viewport — dispara sempre
 * que o componente é montado/desmontado, útil dentro de `AnimatePresence`
 * pra alternância de conteúdo condicional). Adaptado de cuicui.day
 * (`other/transition-wrappers/blur-appear`), MIT.
 *
 * Absorvido por `scroll-reveal` (grupo "layout") em vez de `text-effect`:
 * embora o gatilho seja diferente (mount vs. viewport), os dois formam a
 * mesma família "wrapper de reveal/entrada pra qualquer `children`" — e
 * `text-effect` é um dispatcher fino só pra efeitos de TEXTO (seu próprio
 * arquivo documenta explicitamente "NAO usar absorbs aqui", já que nenhum
 * dos componentes de texto que ele despacha delega pra ele). Empurrar
 * `blur-appear` — que anima um `children` arbitrário, não texto — pra dentro
 * dessa exceção quebraria a convenção já estabelecida. Ver
 * `docs/component-import/cuicui/PLAN.md` (leva `cuicui-other-03`).
 *
 * Adaptações:
 * - `transition={{ duration: 0.7, type: "ease" }}` (0.7s não existe na
 *   escala de `@/lib/motion`, que topa em `MOTION_DURATION.slower` = 500ms,
 *   e `type: "ease"` nem é uma chave válida de `Transition` do motion —
 *   bug latente na origem) → const de módulo documentada combinando
 *   `MOTION_DURATION.slower` + `MOTION_EASE.decelerate` (entrada
 *   desacelerando até parar, mesmo raciocínio de `transitionEnter` em
 *   `@/lib/motion/transitions.ts`, só que no teto da escala em vez do
 *   padrão, pra preservar a sensação "mais lenta e deliberada" da origem
 *   sem inventar um degrau novo de duração — mesmo precedente de
 *   `transitionSquish`).
 * - Deslocamento vertical `-20` (px cru) → `MOTION_DISTANCE.md` (16px,
 *   token de distância de entrada/saída).
 */
import { motion } from "motion/react";

import { MOTION_DISTANCE, MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

import type { BlurAppearProps } from "./blur-appear.types";

const BLUR_APPEAR_TRANSITION = { duration: MOTION_DURATION.slower, ease: MOTION_EASE.decelerate };

export function BlurAppear({ children, className }: BlurAppearProps) {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, filter: "blur(10px)", y: -MOTION_DISTANCE.md }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      exit={{ opacity: 0, filter: "blur(20px)", y: -MOTION_DISTANCE.md }}
      transition={BLUR_APPEAR_TRANSITION}
    >
      {children}
    </motion.div>
  );
}
