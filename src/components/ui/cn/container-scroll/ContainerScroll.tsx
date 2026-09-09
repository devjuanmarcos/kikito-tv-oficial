"use client";
/**
 * ContainerScroll — um "monitor" 3D que começa tombado
 * (`rotateX(20deg)`) e se endireita conforme a página rola, com o título
 * subindo. Adaptado da Aceternity UI, origem `container-scroll-animation`
 * (ver `docs/component-import/aceternity/PLAN.md`). Componente novo, grupo
 * "display" — primo genérico do `macbook-scroll`.
 *
 * Adaptações:
 * - Chassi do monitor (`border-[#6C6C6C]`, `bg-[#222222]`) mantido literal:
 *   é mockup de hardware, mesma exceção de `macbook-scroll`/`warp-background`.
 *   A tela (`bg-gray-100 dark:bg-zinc-900`) → `bg-raised` (é superfície de
 *   conteúdo, reage ao tema).
 * - `boxShadow` de 6 camadas mantido literal (sombra de design específica).
 * - `window.innerWidth` do `isMobile` guardado com `typeof window`.
 * - `Header`/`Card` com props `any` → tipadas; `Card` recebia `translate`
 *   sem usar → removido.
 */
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

import type {
  ContainerScrollCardProps,
  ContainerScrollHeaderProps,
  ContainerScrollProps,
} from "./container-scroll.types";

export function ContainerScroll({ titleComponent, children }: ContainerScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(typeof window !== "undefined" && window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [0.7, 0.9] : [1.05, 1]);
  const translate = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div ref={containerRef} className="relative flex h-[60rem] items-center justify-center p-2 md:h-[80rem] md:p-20">
      <div className="relative w-full py-10 md:py-40" style={{ perspective: "1000px" }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
}

function Header({ translate, titleComponent }: ContainerScrollHeaderProps) {
  return (
    <motion.div style={{ translateY: translate }} className="mx-auto max-w-5xl text-center">
      {titleComponent}
    </motion.div>
  );
}

function Card({ rotate, scale, children }: ContainerScrollCardProps) {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow:
          "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003",
      }}
      /* chassi de hardware: literais mantidos (exceção macbook-scroll) */
      className="mx-auto -mt-12 h-[30rem] w-full max-w-5xl rounded-[30px] border-4 border-[#6C6C6C] bg-[#222222] p-2 shadow-2xl md:h-[40rem] md:p-6"
    >
      <div className="h-full w-full overflow-hidden rounded-(--radius-xl) bg-raised md:p-4">{children}</div>
    </motion.div>
  );
}
