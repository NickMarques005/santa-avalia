import { MarqueeSelectionRect } from "@/shared/hooks/ui/selection/useMarqueeSelection";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

export interface MarqueeSelectionBoxProps {
  // Retângulo atual (coordenadas locais do container que hospeda o gesto).
  // `null` = nenhum arrasto em andamento, o componente não renderiza nada.
  rect: MarqueeSelectionRect | null;
  // Segue a mesma paleta de 10 cores já usada nos cards/preview de tema do
  // Form Builder (`_theme-color-config-card.scss`), pra manter consistência
  // visual com o tema escolhido pelo usuário.
  themeColor?: FormThemeColor;
  className?: string;
}
