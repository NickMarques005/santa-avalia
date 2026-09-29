import { Navigate, RouteObject } from "react-router-dom";
import {
  CurrentEventEditPaths,
  CurrentEventEditSubPaths,
} from "@/shared/constants/paths/app/event/currentEventEditPaths";
import EditResourcesRoutes from "./resources/EditResourcesRoutes";
import { CurrentEditEventProvider } from "@/features/events/contexts/edit/CurrentEditEventContext";
import { lazy } from "react";

const CurrentEventEditStructure = lazy(
  () => import("@/features/events/components/CurrentEventEditStructure"),
);
const EditEventGeneralPage = lazy(
  () => import("@/features/events/pages/edit/EditEventGeneralPage"),
);
const EditEventInfoPage = lazy(
  () => import("@/features/events/pages/edit/EditEventInfoPage"),
);
const EditEventMembersPage = lazy(
  () => import("@/features/events/pages/edit/EditEventMembersPage"),
);
const EditEventInvitationsPage = lazy(
  () => import("@/features/events/pages/edit/EditEventInvitationsPage"),
);
const EditEventTasksPage = lazy(
  () => import("@/features/events/pages/edit/EditEventTasksPage"),
);
const EditEventActivitiesPage = lazy(
  () => import("@/features/events/pages/edit/EditEventActivitiesPage"),
);
const EditEventSettingsPage = lazy(
  () => import("@/features/events/pages/edit/EditEventSettingsPage"),
);
const EditEventManagementPage = lazy(
  () => import("@/features/events/pages/edit/EditEventManagementPage"),
);
const EditEventSessionsPage = lazy(
  () => import("@/features/events/pages/edit/EditEventSessionsPage"),
);

const CurrentEventEditRoutes: RouteObject = {
  path: CurrentEventEditPaths.ROOT,
  element: (
    <CurrentEditEventProvider>
      <CurrentEventEditStructure />
    </CurrentEditEventProvider>
  ),
  children: [
    // default redirect para geral
    {
      index: true,
      element: <Navigate to={CurrentEventEditSubPaths.GENERAL} replace />,
    },
    {
      path: CurrentEventEditSubPaths.GENERAL,
      element: <EditEventGeneralPage />,
    },
    {
      path: `${CurrentEventEditSubPaths.RESOURCES}/*`,
      ...EditResourcesRoutes,
    },
    { path: CurrentEventEditSubPaths.INFO, element: <EditEventInfoPage /> },
    {
      path: CurrentEventEditSubPaths.MEMBERS,
      children: [
        { index: true, element: <EditEventMembersPage /> },
        { path: "convites", element: <EditEventInvitationsPage /> },
      ],
    },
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
      children: [{ index: true, element: <EditEventSettingsPage /> }],
    },
    {
      path: CurrentEventEditSubPaths.MANAGEMENT,
      element: <EditEventManagementPage />,
    },
    {
      path: CurrentEventEditSubPaths.SESSIONS,
      element: <EditEventSessionsPage />,
    },
  ],
};

export default CurrentEventEditRoutes;
