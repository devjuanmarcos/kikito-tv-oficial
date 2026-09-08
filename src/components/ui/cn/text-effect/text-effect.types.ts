import type { AnimatedNumberProps } from "@/components/ui/cn/animated-number";
import type { ColourfulTextProps } from "@/components/ui/cn/colourful-text";
import type { FlipWordsProps } from "@/components/ui/cn/flip-words";
import type { MorphingTextProps } from "@/components/ui/cn/morphing-text";
import type { TextGenerateProps } from "@/components/ui/cn/text-generate";
import type { TextGradientProps } from "@/components/ui/cn/text-gradient";
import type { TextShineProps } from "@/components/ui/cn/text-shine";
import type { TextWaveProps } from "@/components/ui/cn/text-wave";
import type { TypewriterProps } from "@/components/ui/cn/typewriter";

export type TextEffectType =
  | "typewriter"
  | "morph"
  | "gradient"
  | "number"
  | "shine"
  | "wave"
  | "generate"
  | "flip"
  | "rainbow";

export type TextEffectProps =
  | ({ effect?: "typewriter" } & TypewriterProps)
  | ({ effect: "morph" } & MorphingTextProps)
  | ({ effect: "gradient" } & TextGradientProps)
  | ({ effect: "number" } & AnimatedNumberProps)
  | ({ effect: "shine" } & TextShineProps)
  | ({ effect: "wave" } & TextWaveProps)
  | ({ effect: "generate" } & TextGenerateProps)
  | ({ effect: "flip" } & FlipWordsProps)
  | ({ effect: "rainbow" } & ColourfulTextProps);
