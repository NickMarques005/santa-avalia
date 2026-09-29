export type LiveEventsSidebarWidgetMode = "compact" | "full";

export interface LiveEventsSidebarWidgetProps {
  mode?: LiveEventsSidebarWidgetMode;
  className?: string;
  // usa LiveEventsSidebarWidgetDrawer no lugar do popover — o popover
  // posiciona mal em sidebars mobile (AnimatedSidebarWrapper em tela cheia)
  isMobile?: boolean;
}