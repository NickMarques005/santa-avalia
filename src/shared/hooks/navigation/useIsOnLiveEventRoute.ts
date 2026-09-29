import { useLocation } from "react-router-dom";
import { CompleteEventPaths } from "@/shared/constants/paths/app/event/eventPaths";

// true quando a rota atual está dentro da área de evento em andamento
// (/app/eventos/em-andamento/:id/...) — usado pra dar destaque visual
// (ex: variant "live" do SidebarIconWrapper) enquanto o usuário está
// literalmente dentro de um evento ao vivo.
export function useIsOnLiveEventRoute(): boolean {
  const location = useLocation();
  return location.pathname.startsWith(`${CompleteEventPaths.LIVE_PREFIX}/`);
}

export default useIsOnLiveEventRoute;
