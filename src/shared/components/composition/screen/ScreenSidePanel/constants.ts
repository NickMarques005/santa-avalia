import { Transition } from "framer-motion";

// Spring compartilhado entre o slide-in do painel (RetractableSidebar, modo
// push/overlay) e o padding-right que simula "push" no conteúdo
// (ScreenSidePanelProvider) — mesma sensação de movimento nos dois, ainda
// que sejam 2 springs independentes.
export const SIDE_PANEL_SPRING: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 30,
};
