export interface ShootingStarsProps {
  minSpeed?: number;
  maxSpeed?: number;
  minDelay?: number;
  maxDelay?: number;
  starColor?: string;
  trailColor?: string;
  starWidth?: number;
  starHeight?: number;
  /**
   * Quantas estrelas simultâneas manter no ar. `1` (default) é o
   * comportamento original — uma estrela de cada vez, cadência natural.
   * Valores maiores (ex.: 15-20) produzem um efeito de "chuva de meteoros".
   */
  count?: number;
  className?: string;
}
