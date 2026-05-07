export type DefaultComponentSizeDefinitions = "xxs" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl";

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

export type FixedSpacingDefinitions = "sm" | "md" | "lg";

export interface ElementDimensions {
  width: number;
  height: number;
}