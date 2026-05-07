import { Navigate, RouteObject } from "react-router-dom";
import { CurrentEventEditPaths, CurrentEventEditSubPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import EditResourcesRoutes from "./resources/EditResourcesRoutes";
import { CurrentEventProvider } from "@/features/events/contexts/CurrentEventContext";
import { lazy } from "react";

const CurrentEventEditStructure     = lazy(() => import("@/features/events/components/CurrentEventEditStructure"));
const EditEventGeneralPage          = lazy(() => import("@/features/events/pages/edit/EditEventGeneralPage"));
const EditEventInfoPage             = lazy(() => import("@/features/events/pages/edit/EditEventInfoPage"));
const EditEventMembersPage          = lazy(() => import("@/features/events/pages/edit/EditEventMembersPage"));
const EditEventConversationsPage    = lazy(() => import("@/features/events/pages/edit/EditEventConversationsPage"));
const EditEventTasksPage            = lazy(() => import("@/features/events/pages/edit/EditEventTasksPage"));
const EditEventActivitiesPage       = lazy(() => import("@/features/events/pages/edit/EditEventActivitiesPage"));
const EditEventSettingsPage         = lazy(() => import("@/features/events/pages/edit/EditEventSettingsPage"));

const CurrentEventEditRoutes: RouteObject = {
  path: CurrentEventEditPaths.ROOT,
  element: (
    <CurrentEventProvider>
      <CurrentEventEditStructure />
    </CurrentEventProvider>
  ),
  children: [
    // default redirect para geral
    { index: true, element: <Navigate to={CurrentEventEditSubPaths.GENERAL} replace /> },
    { path: CurrentEventEditSubPaths.GENERAL, element: <EditEventGeneralPage /> },
    {
      path: `${CurrentEventEditSubPaths.RESOURCES}/*`,
      ...EditResourcesRoutes,
    },
    { path: CurrentEventEditSubPaths.INFO, element: <EditEventInfoPage /> },
    { path: CurrentEventEditSubPaths.MEMBERS, element: <EditEventMembersPage /> },
    { path: CurrentEventEditSubPaths.CHAT, element: <EditEventConversationsPage /> },
    { path: CurrentEventEditSubPaths.TASKS, element: <EditEventTasksPage /> },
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