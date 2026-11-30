import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Navigate, RouteObject } from "react-router-dom";
import { CurrentEventLivePaths } from "@/shared/constants/paths/app/event/currentEventLivePaths";

// A avaliação individual (/avaliacoes/:evaluationId) NÃO vive aqui: é uma rota
// desacoplada do namespace do evento (ver EvaluationsRoutes).
const CurrentEventLiveRoutes: RouteObject = {
  path: CurrentEventLivePaths.ROOT, // "em-andamento/:id"
  lazy: lazyPage(() => import("@/features/events/subfeatures/live/components/CurrentEventLiveStructure")),
  children: [
    // /eventos/em-andamento/:id → /geral
    {
      index: true,
      element: <Navigate to={CurrentEventLivePaths.DASHBOARD} replace />,
    },

    // /geral (dashboard)
    {
      path: CurrentEventLivePaths.DASHBOARD,
      lazy: lazyPage(() => import("@/features/events/subfeatures/live/pages/CurrentEventLiveGeneralPage")),
    },

    // /sessoes (detalhe de sessão é um drawer/painel, não uma rota própria —
    // ver LiveSessionPreviewTrigger)
    {
      path: CurrentEventLivePaths.SESSIONS,
      lazy: lazyPage(() => import("@/features/events/subfeatures/live/pages/CurrentEventLiveSessionsPage")),
    },

    // /projetos e /projetos/:projectId
    {
      path: CurrentEventLivePaths.PROJECTS,
      lazy: lazyPage(() => import("@/features/events/subfeatures/live/pages/CurrentEventLiveProjectsPage")),
    },
    {
      path: CurrentEventLivePaths.PROJECT_DETAIL,
      lazy: lazyPage(() => import("@/features/events/subfeatures/live/pages/CurrentEventLiveProjectDetailPage")),
    },

    // /avaliacoes (+ "minhas": visão Meus, além do Todos)
    {
      path: CurrentEventLivePaths.EVALUATIONS,
      lazy: lazyPage(() => import("@/features/events/subfeatures/live/pages/CurrentEventLiveEvaluationsPage")),
    },
    {
      path: CurrentEventLivePaths.EVALUATIONS_MINE,
      lazy: lazyPage(() => import("@/features/events/subfeatures/live/pages/CurrentEventLiveMyEvaluationsPage")),
    },

    // /configuracoes
    {
      path: CurrentEventLivePaths.SETTINGS,
      lazy: lazyPage(() => import("@/features/events/subfeatures/live/pages/CurrentEventLiveSettingsPage")),
    },
  ],
};

export default CurrentEventLiveRoutes;
