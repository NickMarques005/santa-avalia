import type { ReactNode } from "react";
import type { AsyncSectionState } from "../../types/asyncSection.types";

export interface SectionAsyncBodyProps {
  // Sem `state` a seção é estática e só renderiza o conteúdo
  state?: AsyncSectionState;
  // Esqueleto mostrado enquanto carrega (com a forma do conteúdo, pra não "pular")
  skeleton: ReactNode;
  children: ReactNode;
}
