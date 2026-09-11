export interface DynamicSquareBackgroundProps {
  /** Título do card. */
  title: string;
  /** Rótulo curto ao lado do título (ex: "NEW"). */
  tag: string;
  /** Descrição abaixo do título. */
  description: string;
  /** Texto do botão de call-to-action. */
  buttonText: string;
  /** Href do botão. */
  buttonHref: string;
  className?: string;
}
