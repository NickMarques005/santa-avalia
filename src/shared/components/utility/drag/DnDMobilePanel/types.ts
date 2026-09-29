import type React from "react";
import { IconType } from "react-icons";

export type DnDMobilePanelCorner = "top" | "bottom";
export type DnDMobilePanelPosition = "sticky" | "fixed";
// Ver DndSidePanelMotionVariant (mesma ideia, eixo vertical aqui).
export type DnDMobilePanelMotionVariant = "slide" | "fade" | "none";

export interface DnDMobilePanelProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: IconType;
  className?: string;
  children?: React.ReactNode;
  // "bottom" (padrão) prende ao canto inferior da tela/container; "top" ao
  // canto superior.
  corner?: DnDMobilePanelCorner;
  // "fixed" (padrão): sai do fluxo do DOM e flutua sobre o conteúdo,
  // ocupando sempre o mesmo canto da viewport, independente do scroll.
  // "sticky": fica preso ao início (corner="top") ou fim (corner="bottom")
  // do container pai — some naturalmente quando o fim desse container
  // rolar para dentro da tela, sem sobrepor conteúdo abaixo dele. Exige que
  // este painel seja renderizado como filho direto do container cujo
  // início/fim deve ser respeitado (ex: logo após a lista, se corner
  // ="bottom").
  position?: DnDMobilePanelPosition;
  // % da altura da viewport que o painel ocupa.
  heightVh?: number;
  motionVariant?: DnDMobilePanelMotionVariant;
}
