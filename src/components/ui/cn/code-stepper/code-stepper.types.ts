import type React from "react";

export interface CodeStepperStep {
  title: string;
  code: string;
}

export interface CodeStepperProps {
  steps: CodeStepperStep[];
  className?: string;
  style?: React.CSSProperties;
}
