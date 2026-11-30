import { FormThemeColor } from "@/shared/types/form/form-theme.types";

export interface BuilderCanvasProps {
  themeColor?: FormThemeColor;
  /** Há barra de ferramentas flutuando sobre o topo do canvas (reserva espaço para ela). */
  hasTools?: boolean;
}
