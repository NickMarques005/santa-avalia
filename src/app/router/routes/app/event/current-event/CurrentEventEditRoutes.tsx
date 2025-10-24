import { Outlet, Navigate, RouteObject } from "react-router-dom";
import { CurrentEventProvider } from "@/features/event/contexts/CurrentEventContext";
import EventEditStructure from "@/features/event/components/edit/base/CurrentEventEditStructure";
import { CurrentEventEditPaths, CurrentEventEditSubPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import EditEventMembersPage from "@/features/event/pages/edit/EditEventMembersPage";
import EditEventConversationsPage from "@/features/event/pages/edit/EditEventConversationsPage";
import EditEventActivitiesPage from "@/features/event/pages/edit/EditEventActivitiesPage";
import EditEventSettingsPage from "@/features/event/pages/edit/EditEventSettingsPage";
import EditEventInfoPage from "@/features/event/pages/edit/EditEventInfoPage/EditEventInfoPage";
import EditResourcesRoutes from "./resources/EditResourcesRoutes";

const SectionLayout = ({ name }: { name: string }) => (
  <div style={{ padding: 20 }}>
    <h3>{name}</h3>
    <Outlet />
  </div>
);

const CurrentEventEditRoutes: RouteObject = {
  path: CurrentEventEditPaths.ROOT,
  element: (
    <CurrentEventProvider>
      <EventEditStructure />
    </CurrentEventProvider>
  ),
  children: [
    // default redirect para geral
    { index: true, element: <Navigate to={CurrentEventEditSubPaths.GENERAL} replace /> },
    { path: CurrentEventEditSubPaths.GENERAL, element: <SectionLayout name="Geral" /> },
    {
      path: `${CurrentEventEditSubPaths.RESOURCES}/*`,
      ...EditResourcesRoutes,
    },
    { path: CurrentEventEditSubPaths.INFO, element: <EditEventInfoPage /> },
    { path: CurrentEventEditSubPaths.MEMBERS, element: <EditEventMembersPage /> },
    { path: CurrentEventEditSubPaths.CHAT, element: <EditEventConversationsPage /> },
    {
      path: CurrentEventEditSubPaths.ACTIVITIES,
      children: [
        { index: true, element: <EditEventActivitiesPage /> },
        { path: ":activityId", element: <div>Detalhes da atividade</div> },
      ],
    },
    {
      path: CurrentEventEditSubPaths.SETTINGS,
      children: [
        { index: true, element: <EditEventSettingsPage /> },
      ],
    },
  ],
};

export default CurrentEventEditRoutes;