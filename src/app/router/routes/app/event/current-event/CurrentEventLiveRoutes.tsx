import { Navigate, RouteObject } from "react-router-dom";
import { CurrentEventLivePaths } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { lazy } from "react";

const CurrentEventLivePageStructure     = lazy(() => import("@/features/events/components/CurrentEventLiveStructure"));
const CurrentEventLiveGeneralPage       = lazy(() => import("@/features/events/pages/live/CurrentLiveEventGeneralPage/CurrentLiveEventGeneralPage"));
const CurrentEventLiveProjectsPage      = lazy(() => import("@/features/events/pages/live/CurrentEventLiveProjectsPage"));
const CurrentEventLiveEvaluationsPage   = lazy(() => import("@/features/events/pages/live/CurrentLiveEventEvaluationsPage/CurrentLiveEventEvaluationsPage"));

const CurrentEventLiveRoutes: RouteObject = {
  path: CurrentEventLivePaths.ROOT, // "em-andamento/:slug"
  element: <CurrentEventLivePageStructure />,
  children: [
    { index: true, element: <Navigate to={CurrentEventLivePaths.DASHBOARD} replace /> },

    // /eventos/em-andamento/:slug (dashboard/geral)
    { path: CurrentEventLivePaths.DASHBOARD, element: <CurrentEventLiveGeneralPage /> },

    // /eventos/em-andamento/:slug/projetos
    {
      path: CurrentEventLivePaths.PROJECTS,
      element: <CurrentEventLiveProjectsPage />,
      children: [
        { index: true, element: <CurrentEventLiveProjectsPage /> },
        { path: ":projectId", element: <div>Detalhes do projeto (live)</div> },
      ],
    },

    // /eventos/em-andamento/:slug/avaliacoes
    {
      path: CurrentEventLivePaths.EVALUATIONS,
      element: <CurrentEventLiveEvaluationsPage />,
      children: [
        { index: true, element: <CurrentEventLiveEvaluationsPage /> },
        { path: ":evaluationId", element: <div>Detalhes da avaliação</div> },
      ],
    },
  ],
};

export default CurrentEventLiveRoutes;