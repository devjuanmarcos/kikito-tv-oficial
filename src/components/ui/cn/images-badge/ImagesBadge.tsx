"use client";
/**
 * ImagesBadge — badge de "pasta 3D" que abre em leque revelando até 3
 * fotos ao passar o mouse (spring physics). Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo — sem
 * relação com `avatar-group` (stack de avatares, sem pasta/leque), grupo
 * "display".
 *
 * Cor da pasta: `amber-400/500` (skeuomorfismo de pasta de papel amarela)
 * -> `bg-kinpaku`/`bg-kinpaku-soft` — Kinpaku ("folha de ouro") é
 * literalmente o token dourado da paleta, encaixe semântico direto, não
 * só visual.
 *
 * `rounded-[3px]`/`[4px]`/`rounded-t-[2px]`: raio real do canto de uma
 * pasta/foto de papel pequena, não escala de UI — mesma lógica das
 * keycaps do `keyboard`, fica abaixo da escala de `--radius-*` por design.
 */
import { motion } from "motion/react";
import type React from "react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import type { ImagesBadgeProps } from "./images-badge.types";

export function ImagesBadge({
  text,
  images,
  className,
  href,
  target,
  folderSize = { width: 32, height: 24 },
  teaserImageSize = { width: 20, height: 14 },
  hoverImageSize = { width: 48, height: 32 },
  hoverTranslateY = -35,
  hoverSpread = 20,
  hoverRotation = 15,
  style,
}: ImagesBadgeProps) {
  const [isHovered, setIsHovered] = useState(false);
  const displayImages = images.slice(0, 3);
  const tabWidth = folderSize.width * 0.375;
  const tabHeight = folderSize.height * 0.25;
  const Comp = (href ? "a" : "div") as React.ElementType;

  return (
    <Comp
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      style={style}
      className={cn(
        "inline-flex cursor-pointer items-center gap-(--spacing-sm) [perspective:1000px] [transform-style:preserve-3d]",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="relative"
        style={{ width: folderSize.width, height: folderSize.height, transformStyle: "preserve-3d" }}
      >
        {/* costas da pasta */}
        <div className="absolute inset-0 rounded-[4px] bg-kinpaku shadow-sm">
          <div
            className="absolute left-0.5 rounded-t-[2px] bg-kinpaku-soft"
            style={{ top: -tabHeight * 0.65, width: tabWidth, height: tabHeight }}
          />
        </div>

        {displayImages.map((image, index) => {
          const total = displayImages.length;
          const baseRotation =
            total === 1 ? 0 : total === 2 ? (index - 0.5) * hoverRotation : (index - 1) * hoverRotation;
          const hoverY = hoverTranslateY - (total - 1 - index) * 3;
          const hoverX = total === 1 ? 0 : total === 2 ? (index - 0.5) * hoverSpread : (index - 1) * hoverSpread;
          const teaseY = -4 - (total - 1 - index) * 1;
          const teaseRotation = total === 1 ? 0 : total === 2 ? (index - 0.5) * 3 : (index - 1) * 3;

          return (
            <motion.div
              key={image}
              className="absolute top-0.5 left-1/2 origin-bottom overflow-hidden rounded-[3px] bg-base shadow-sm ring-1 ring-rule"
              animate={{
                x: `calc(-50% + ${isHovered ? hoverX : 0}px)`,
                y: isHovered ? hoverY : teaseY,
                rotate: isHovered ? baseRotation : teaseRotation,
                width: isHovered ? hoverImageSize.width : teaserImageSize.width,
                height: isHovered ? hoverImageSize.height : teaserImageSize.height,
              }}
              transition={{ type: "spring", stiffness: 400, damping: 25, delay: index * 0.03 }}
              style={{ zIndex: 10 + index }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- tamanho anima via motion (width/height em px), next/image não encaixa nesse redimensionamento contínuo */}
              <img src={image} alt="" className="h-full w-full object-cover" />
            </motion.div>
          );
        })}

        {/* frente da pasta (achata e inclina mais no hover) */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-[85%] origin-bottom rounded-[4px] bg-kinpaku shadow-sm"
          animate={{ rotateX: isHovered ? -45 : -25, scaleY: isHovered ? 0.8 : 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          style={{ transformStyle: "preserve-3d", zIndex: 20 }}
        >
          <div className="absolute top-1 right-1 left-1 h-px bg-kinpaku-soft/50" />
        </motion.div>
      </div>

      <span className="text-body-callout font-medium text-foreground">{text}</span>
    </Comp>
  );
}
