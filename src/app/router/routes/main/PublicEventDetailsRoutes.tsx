import { Navigate, RouteObject } from "react-router-dom";
import { lazy } from "react";
const PublicEventDetailsPageStructure = lazy(() => import("@/features/main/components/PublicEventDetailsStructure"));
const PublicEventDetailsPage = lazy(() => import("@/features/main/pages/PublicEventDetailsPage"));
const PublicEventDisciplinesPage = lazy(() => import("@/features/main/pages/PublicEventDisciplinesPage"));
const PublicEventProjectsPage = lazy(() => import("@/features/main/pages/PublicEventProjectsPage"));
const PublicEventCollaboratorsPage = lazy(() => import("@/features/main/pages/PublicEventCollaboratorsPage"));

import { PublicEventPaths } from "@/shared/constants/paths/main/publicEventPaths";


const PublicEventDetailsRoutes: RouteObject = {
  // "ver/:slug" — encaixa sob /eventos
  path: PublicEventPaths.VIEW,
  element: <PublicEventDetailsPageStructure />,
  children: [
    // /eventos/ver/:slug → redireciona para /detalhes
    {
      index: true,
      element: <Navigate to={PublicEventPaths.DETAILS} replace />,
    },

    // /eventos/ver/:slug/detalhes
    {
      path: PublicEventPaths.DETAILS,
      element: <PublicEventDetailsPage />,
    },

    // /eventos/ver/:slug/disciplinas
    {
      path: PublicEventPaths.DISCIPLINES,
      element: <PublicEventDisciplinesPage />,
    },

    // /eventos/ver/:slug/projetos
    {
      path: PublicEventPaths.PROJECTS,
      element: <PublicEventProjectsPage />,
    },

    // /eventos/ver/:slug/colaboradores
    {
      path: PublicEventPaths.COLLABORATORS,
      element: <PublicEventCollaboratorsPage />,
    },
  ],
};

export default PublicEventDetailsRoutes;