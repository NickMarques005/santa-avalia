export type LiveEventsSidebarWidgetMode = "compact" | "full";

export interface LiveEventsSidebarWidgetProps {
  mode?: LiveEventsSidebarWidgetMode;
  className?: string;
  // usa LiveEventsSidebarWidgetDrawer no lugar do popover — o popover
  // posiciona mal em sidebars mobile (AnimatedSidebarWrapper em tela cheia)
  isMobile?: boolean;
  // false trava o modo full sempre recolhido e esconde o botão de expandir
  // (sidebars com pouco espaço vertical). Padrão: true
  allowExpand?: boolean;
}