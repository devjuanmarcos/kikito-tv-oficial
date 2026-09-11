import type React from "react";

export type SimpleAlertIntent = "info" | "success" | "warning" | "danger" | "neutral";

export interface SimpleAlertProps {
  title: string;
  description?: string;
  intent?: SimpleAlertIntent;
  icon?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
