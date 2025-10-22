import { Outlet, RouteObject, Navigate } from "react-router-dom";
import { CurrentEventLivePaths, CurrentEventLiveSubPaths } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { CurrentEventProvider } from "@/features/desktop/contexts/CurrentEventContext";

const LiveSection = ({ name }: { name: string }) => (
  <div style={{ padding: 16 }}>
    <h3>{name}</h3>
    <Outlet />
  </div>
);

const CurrentEventLiveRoutes: RouteObject = {
  path: CurrentEventLivePaths.ROOT,
  element: (
    <CurrentEventProvider>
      <></>
    </CurrentEventProvider>
  ),
  children: [
    { index: true, element: <Navigate to="." replace /> }, // index = dashboard
    { path: CurrentEventLiveSubPaths.SESSIONS, element: <LiveSection name="Sessões" /> },
    { path: CurrentEventLiveSubPaths.ATTENDANCE, element: <LiveSection name="Presenças" /> },
    { path: CurrentEventLiveSubPaths.CHAT, element: <LiveSection name="Chat" /> },
    { path: CurrentEventLiveSubPaths.REPORTS, element: <LiveSection name="Relatórios" /> },
  ],
};

export default CurrentEventLiveRoutes;