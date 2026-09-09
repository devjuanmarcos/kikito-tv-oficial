"use client";
/**
 * HeroParallax — hero da Aceternity: 3 fileiras de cards de produto que
 * deslizam horizontalmente em sentidos alternados conforme rola, com a
 * grade inteira tombando de perspectiva (`rotateX`/`rotateZ` + spring).
 * Adaptado da Aceternity UI (ver `docs/component-import/aceternity/PLAN.md`).
 * Componente novo, grupo "display".
 *
 * Adaptações:
 * - `Header` com título hardcoded ("The Ultimate development studio") →
 *   props `title`/`description` (defaults em pt).
 * - `dark:text-white`/`dark:text-neutral-200` → `text-foreground`/
 *   `text-muted`.
 * - Scrim de hover `bg-black` → `bg-[oklch(0%_0_0)]`.
 * - `text-2xl md:text-7xl`/`text-base md:text-xl` → tokens de tipografia.
 * - `<img>` com `alt` do produto. `React.useRef(null)` → tipado.
 */
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef } from "react";

import type { HeroParallaxProduct, HeroParallaxProps } from "./hero-parallax.types";

const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

export function HeroParallax({
  products,
  title = "O estúdio de produto definitivo",
  description = "Construímos produtos bonitos com as tecnologias mais recentes. Um time de devs e designers apaixonados por criar coisas incríveis.",
}: HeroParallaxProps) {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const translateX = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1000]), springConfig);
  const translateXReverse = useSpring(useTransform(scrollYProgress, [0, 1], [0, -1000]), springConfig);
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.2], [15, 0]), springConfig);
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.2], [0.2, 1]), springConfig);
  const rotateZ = useSpring(useTransform(scrollYProgress, [0, 0.2], [20, 0]), springConfig);
  const translateY = useSpring(useTransform(scrollYProgress, [0, 0.2], [-700, 500]), springConfig);

  return (
    <div
      ref={ref}
      className="relative flex h-[300vh] flex-col self-auto overflow-hidden py-40 antialiased [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header title={title} description={description} />
      <motion.div style={{ rotateX, rotateZ, translateY, opacity }}>
        <motion.div className="mb-20 flex flex-row-reverse space-x-20 space-x-reverse">
          {firstRow.map((product) => (
            <ProductCard product={product} translate={translateX} key={product.title} />
          ))}
        </motion.div>
        <motion.div className="mb-20 flex flex-row space-x-20">
          {secondRow.map((product) => (
            <ProductCard product={product} translate={translateXReverse} key={product.title} />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-20 space-x-reverse">
          {thirdRow.map((product) => (
            <ProductCard product={product} translate={translateX} key={product.title} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function Header({ title, description }: { title: string; description: string }) {
  return (
    <div className="relative top-0 left-0 mx-auto w-full max-w-7xl px-4 py-20 md:py-40">
      <h1 className="text-heading-04 font-bold text-foreground md:text-heading-01">{title}</h1>
      <p className="mt-8 max-w-2xl text-body-paragraph text-muted md:text-body-title">{description}</p>
    </div>
  );
}

function ProductCard({ product, translate }: { product: HeroParallaxProduct; translate: MotionValue<number> }) {
  return (
    <motion.div
      style={{ x: translate }}
      whileHover={{ y: -20 }}
      className="group/product relative h-96 w-[30rem] shrink-0"
    >
      <a href={product.link} className="block group-hover/product:shadow-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.thumbnail}
          height="600"
          width="600"
          className="absolute inset-0 h-full w-full object-cover object-left-top"
          alt={product.title}
        />
      </a>
      <div className="pointer-events-none absolute inset-0 h-full w-full bg-[oklch(0%_0_0)] opacity-0 group-hover/product:opacity-80" />
      <h2 className="absolute bottom-4 left-4 text-white opacity-0 group-hover/product:opacity-100">{product.title}</h2>
    </motion.div>
  );
}
