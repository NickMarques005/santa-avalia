import { ComponentType } from "react";

export interface EventDayIllustrationProps {
  scene: ComponentType;
  // Card visível na tela: fora dela as animações ficam pausadas
  playing: boolean;
}
