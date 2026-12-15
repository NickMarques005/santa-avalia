import { ReactNode } from "react";

export interface ShowcaseIllustrationProps {
  // Aba ativa: dispara a entrada escalonada dos cards flutuantes
  active: boolean;
  children: ReactNode;
}
