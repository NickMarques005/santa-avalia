import { Navigate, Outlet, RouteObject } from "react-router-dom";
import { CurrentEventViewPaths } from "@/shared/constants/paths/app/event/currentEventPaths";
import { lazy } from "react";

const CurrentEventViewPageStructure   = lazy(() => import("@/features/events/components/CurrentEventViewStructure"));
const CurrentEventViewGeneralPage     = lazy(() => import("@/features/events/pages/view/CurrentEventViewGeneralPage"));
const CurrentEventViewProjectsPage    = lazy(() => import("@/features/events/pages/view/CurrentEventViewProjectsPage"));
const CurrentEventViewMembersPage     = lazy(() => import("@/features/events/pages/view/CurrentEventViewMembersPage"));
const CurrentEventViewActivitiesPage  = lazy(() => import("@/features/events/pages/view/CurrentEventViewActivitiesPage"));
const CurrentEventViewReportsPage     = lazy(() => import("@/features/events/pages/view/CurrentEventViewReportsPage"));

const SectionLayout = ({ name }: { name: string }) => (
  <div style={{ padding: 20 }}>
    <h3>{name}</h3>
    <Outlet />
  </div>
);

const CurrentEventViewRoutes: RouteObject = {
  // path is the slug route used under /eventos
  path: CurrentEventViewPaths.VIEW_ROUTE, // ":slug"
  element: <CurrentEventViewPageStructure />,
  children: [

    { index: true, element: <Navigate to={CurrentEventViewPaths.GENERAL} replace /> },

    // /eventos/:slug/geral
    { path: CurrentEventViewPaths.GENERAL, element: <CurrentEventViewGeneralPage /> },

    // /eventos/:slug/projetos
    {
      path: CurrentEventViewPaths.PROJECTS,
      element: <CurrentEventViewProjectsPage />,
      children: [
        { index: true, element: <CurrentEventViewProjectsPage /> },
        { path: ":projectId", element: <div>Detalhes do projeto</div> },
      ],
    },

    // /eventos/:slug/membros
    { path: CurrentEventViewPaths.MEMBERS, element: <CurrentEventViewMembersPage /> },

    // /eventos/:slug/atividades
    {
      path: CurrentEventViewPaths.ACTIVITIES,
      element: <CurrentEventViewActivitiesPage />,
      children: [
        { index: true, element: <CurrentEventViewActivitiesPage /> },
        { path: ":activityId", element: <div>Detalhes da atividade</div> },
      ],
    },

    // /eventos/:slug/relatorios
    {
      path: CurrentEventViewPaths.REPORTS,
      element: <CurrentEventViewReportsPage />,
      children: [
        { index: true, element: <CurrentEventViewReportsPage /> },
        { path: ":projectId", element: <div>Detalhes do relatório</div> },
      ],
    },

    // extras — sessões
    { path: CurrentEventViewPaths.SESSIONS, element: <SectionLayout name="Sessões" /> },
  ],
};

export default CurrentEventViewRoutes;