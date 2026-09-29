import { Navigate, RouteObject } from "react-router-dom";
import { CurrentEventLivePaths } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { lazy } from "react";

const CurrentEventLivePageStructure = lazy(
  () => import("@/features/events/components/CurrentEventLiveStructure"),
);
const CurrentEventLiveGeneralPage = lazy(
  () => import("@/features/events/pages/live/CurrentEventLiveGeneralPage"),
);
const CurrentEventLiveSessionsPage = lazy(
  () => import("@/features/events/pages/live/CurrentEventLiveSessionsPage"),
);
const CurrentEventLiveProjectsPage = lazy(
  () => import("@/features/events/pages/live/CurrentEventLiveProjectsPage"),
);
const CurrentEventLiveProjectDetailPage = lazy(
  () => import("@/features/events/pages/live/CurrentEventLiveProjectDetailPage"),
);
const CurrentEventLiveEvaluationsPage = lazy(
  () => import("@/features/events/pages/live/CurrentEventLiveEvaluationsPage"),
);
const CurrentEventLiveMyEvaluationsPage = lazy(
  () => import("@/features/events/pages/live/CurrentEventLiveMyEvaluationsPage"),
);
const CurrentEventLiveSettingsPage = lazy(
  () => import("@/features/events/pages/live/CurrentEventLiveSettingsPage"),
);

// A avaliação individual (/avaliacoes/:evaluationId) NÃO vive aqui: é uma rota
// desacoplada do namespace do evento (ver EvaluationsRoutes).
const CurrentEventLiveRoutes: RouteObject = {
  path: CurrentEventLivePaths.ROOT, // "em-andamento/:id"
  element: <CurrentEventLivePageStructure />,
  children: [
    // /eventos/em-andamento/:id → /geral
    {
      index: true,
      element: <Navigate to={CurrentEventLivePaths.DASHBOARD} replace />,
    },

    // /geral (dashboard)
    {
      path: CurrentEventLivePaths.DASHBOARD,
      element: <CurrentEventLiveGeneralPage />,
    },

    // /sessoes (detalhe de sessão é um drawer/painel, não uma rota própria —
    // ver LiveSessionPreviewTrigger)
    {
      path: CurrentEventLivePaths.SESSIONS,
      element: <CurrentEventLiveSessionsPage />,
    },

    // /projetos e /projetos/:projectId
    {
      path: CurrentEventLivePaths.PROJECTS,
      element: <CurrentEventLiveProjectsPage />,
    },
    {
      path: CurrentEventLivePaths.PROJECT_DETAIL,
      element: <CurrentEventLiveProjectDetailPage />,
    },

    // /avaliacoes (+ "minhas": visão Meus, além do Todos)
    {
      path: CurrentEventLivePaths.EVALUATIONS,
      element: <CurrentEventLiveEvaluationsPage />,
    },
    {
      path: CurrentEventLivePaths.EVALUATIONS_MINE,
      element: <CurrentEventLiveMyEvaluationsPage />,
    },

    // /configuracoes
    {
      path: CurrentEventLivePaths.SETTINGS,
      element: <CurrentEventLiveSettingsPage />,
    },
  ],
};

export default CurrentEventLiveRoutes;
