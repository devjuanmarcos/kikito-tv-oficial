export type AirpodsMockupVariant = "standard" | "pro";

export interface AirpodsMockupProps {
  /** "standard" = AirPods (case menor); "pro" = AirPods Pro (case maior, canto mais arredondado). */
  variant?: AirpodsMockupVariant;
  /** Texto gravado no case. */
  label?: string;
  className?: string;
}
