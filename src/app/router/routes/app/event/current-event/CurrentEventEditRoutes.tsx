import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Navigate, RouteObject } from "react-router-dom";
import {
  CurrentEventEditPaths,
  CurrentEventEditSubPaths,
} from "@/shared/constants/paths/app/event/currentEventEditPaths";
import EditResourcesRoutes from "./resources/EditResourcesRoutes";
import { CurrentEditEventProvider } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";

const CurrentEventEditRoutes: RouteObject = {
  path: CurrentEventEditPaths.ROOT,
  lazy: lazyPage(() => import("@/features/events/subfeatures/edit/components/CurrentEventEditStructure"), {
    render: (CurrentEventEditStructure) => (
      <CurrentEditEventProvider>
        <CurrentEventEditStructure />
      </CurrentEditEventProvider>
    ),
  }),
  children: [
    // default redirect para geral
    {
      index: true,
      element: <Navigate to={CurrentEventEditSubPaths.GENERAL} replace />,
    },
    {
      path: CurrentEventEditSubPaths.GENERAL,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventGeneralPage")),
    },
    {
      path: `${CurrentEventEditSubPaths.RESOURCES}/*`,
      ...EditResourcesRoutes,
    },
    { path: CurrentEventEditSubPaths.INFO, lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventInfoPage")) },
    {
      path: CurrentEventEditSubPaths.MEMBERS,
      children: [
        { index: true, lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventMembersPage")) },
        { path: "convites", lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventInvitationsPage")) },
      ],
    },
    { path: CurrentEventEditSubPaths.TASKS, lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventTasksPage")) },
    { path: CurrentEventEditSubPaths.ACTIVITIES, lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventActivitiesPage")) },
    {
      path: CurrentEventEditSubPaths.SETTINGS,
      children: [{ index: true, lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventSettingsPage")) }],
    },
    {
      path: CurrentEventEditSubPaths.MANAGEMENT,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventManagementPage")),
    },
    {
      path: CurrentEventEditSubPaths.SESSIONS,
      lazy: lazyPage(() => import("@/features/events/subfeatures/edit/pages/EditEventSessionsPage")),
    },
  ],
};

export default CurrentEventEditRoutes;
