import type { ReactNode } from "react";

// Mesma API de DesktopSimpleHeader (title/description/children).
export interface LiveEventHeaderProps {
  title: string;
  description?: string;
  // Controles alinhados à direita do título (ex: checkbox, botão).
  children?: ReactNode;
  className?: string;
}
