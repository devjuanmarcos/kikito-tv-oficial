export interface LayoutTextFlipProps {
  /**
   * Modo do efeito:
   * - `"label"` (default): um prefixo estático + uma palavra em caixa que
   *   troca com animação de layout (origem `layout-text-flip`).
   * - `"container"`: só a caixa, que cresce/encolhe a largura pra caber na
   *   palavra atual enquanto elas trocam (origem `container-text-flip`).
   * @default "label"
   */
  variant?: "label" | "container";
  /** Prefixo estático antes da caixa. Só usado em `variant="label"`. */
  text?: string;
  /** Palavras que se alternam dentro da caixa. */
  words: string[];
  /** ms entre trocas de palavra. @default 3000 */
  duration?: number;
  /** Classe no wrapper. */
  className?: string;
  /** Classe na palavra/caixa. */
  textClassName?: string;
}
