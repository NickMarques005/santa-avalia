import { ComponentType, ReactElement, ReactNode } from "react";

export interface SkeletonCardGridProps {
  items?: number;
  cardHeight?: string;
  rows?: number;
  rowHeights?: string[];
  rowSpacing?: string;

  /**
   * Pode ser:
   * - Uma referência de componente: ComponentType<any>
   * - Um elemento React já instanciado: ReactElement
   * - Uma função render por célula: (index) => ReactNode
   *
   * Se quiser prioridade explícita, use `SkeletonRenderer` (ver abaixo).
   */
  SkeletonComponent?: ComponentType<any> | ReactElement | ((index: number) => ReactNode);

  /**
   * Alternativa explícita e com prioridade: ReactNode fixo ou função (index) => ReactNode.
   * Se definido, terá prioridade sobre SkeletonComponent.
   */
  SkeletonRenderer?: ReactNode | ((index: number) => ReactNode);

  gridClassName?: string;
  cardClassName?: string;
  cardMinWidth?: number;
  gridGap?: number;
}