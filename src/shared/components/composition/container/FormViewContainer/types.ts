import { ReactNode, CSSProperties } from "react";

export interface FormViewContainerProps {
  children: ReactNode;
  // classe extra no container rolável externo (BaseViewContainer)
  className?: string;
  // classe extra no wrapper interno (padding + gap)
  contentClassName?: string;
  // sobrescreve o gap padrão ($spacing-lg, reduzido nos breakpoints)
  gap?: string | number;
  // sobrescreve o padding padrão (1rem, reduzido nos breakpoints)
  padding?: string | number;
  // estica o wrapper interno pra preencher a altura disponível — útil quando
  // o conteúdo tem grid/lista que deve ocupar o espaço remanescente mesmo
  // com poucos itens (ex: grid de projetos, lista de membros)
  stretch?: boolean;
  style?: CSSProperties;
}
