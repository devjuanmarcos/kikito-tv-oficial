import type React from "react";

export interface PlaceholdersAndVanishInputProps {
  /** Frases que giram no placeholder (troca a cada 3s). */
  placeholders: string[];
  /** Chamado a cada digitação (enquanto não está sumindo). */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** Chamado no submit, depois de disparar o efeito de dissolver. */
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
}

/** Partícula do efeito de dissolver, já pré-formatada pro `<canvas>`. */
export interface VanishParticle {
  x: number;
  y: number;
  r: number;
  color: string;
}
