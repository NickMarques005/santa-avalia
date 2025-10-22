import { ComponentType, ReactElement, ReactNode } from "react";

export interface SkeletonCardListProps {
  items?: number;
  cardHeight?: string;
  rows?: number;
  rowSpacing?: string | number;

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

  cardClassName?: string;
  listClassName?: string;
}