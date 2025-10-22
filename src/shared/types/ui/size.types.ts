export type DefaultComponentSizeDefinitions = "xs" | "sm" | "md" | "lg";

/**
 * Tipo para valores de tamanho aceitos
 */
export type SizeValue = number | string | DefaultComponentSizeDefinitions;

/**
 * Resultado da normalização de tamanho
 */
export interface NormalizedSize {
  px: number;
  css: string;
  rem: string;
}
