import type React from "react";

export type QuestionType = "text" | "textarea" | "radio" | "checkbox" | "scale" | "rating";

export interface SurveyQuestion {
  id: string;
  label: string;
  type: QuestionType;
  required?: boolean;
  options?: string[];
  min?: number;
  max?: number;
  placeholder?: string;
}

export type SurveyFormLayout = "all" | "single";

export interface SurveyFormProps {
  title?: string;
  description?: string;
  questions: SurveyQuestion[];
  onSubmit?: (answers: Record<string, unknown>) => void;
  submitLabel?: string;
  /** 'all' (default): todas as perguntas na mesma página/scroll, como sempre foi.
   *  'single': 1 pergunta por vez com barra de progresso e navegação Anterior/Próxima —
   *  absorve o padrão do `Questionnaire` do shadcn/ui. */
  layout?: SurveyFormLayout;
  /** Só em layout="single": mostra um botão "Pular" na pergunta atual quando ela não é obrigatória. */
  allowSkip?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
