import { Navigate, RouteObject } from "react-router-dom";
import { CurrentEventLivePaths } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { lazy } from "react";

const CurrentEventLivePageStructure = lazy(
  () => import("@/features/events/subfeatures/live/components/CurrentEventLiveStructure"),
);
const CurrentEventLiveGeneralPage = lazy(
  () => import("@/features/events/subfeatures/live/pages/CurrentEventLiveGeneralPage"),
);
const CurrentEventLiveSessionsPage = lazy(
  () => import("@/features/events/subfeatures/live/pages/CurrentEventLiveSessionsPage"),
);
const CurrentEventLiveProjectsPage = lazy(
  () => import("@/features/events/subfeatures/live/pages/CurrentEventLiveProjectsPage"),
);
const CurrentEventLiveProjectDetailPage = lazy(
  () => import("@/features/events/subfeatures/live/pages/CurrentEventLiveProjectDetailPage"),
);
const CurrentEventLiveEvaluationsPage = lazy(
  () => import("@/features/events/subfeatures/live/pages/CurrentEventLiveEvaluationsPage"),
);
const CurrentEventLiveMyEvaluationsPage = lazy(
  () => import("@/features/events/subfeatures/live/pages/CurrentEventLiveMyEvaluationsPage"),
);
const CurrentEventLiveSettingsPage = lazy(
  () => import("@/features/events/subfeatures/live/pages/CurrentEventLiveSettingsPage"),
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
