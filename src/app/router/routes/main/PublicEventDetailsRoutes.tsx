import { Navigate, RouteObject } from "react-router-dom";
import { lazy } from "react";
const PublicEventDetailsPageStructure = lazy(() => import("@/features/main/components/PublicEventDetailsStructure"));
const PublicEventDetailsPage = lazy(() => import("@/features/main/pages/PublicEventDetailsPage"));
const PublicEventDisciplinesPage = lazy(() => import("@/features/main/pages/PublicEventDisciplinesPage"));
const PublicEventProjectsPage = lazy(() => import("@/features/main/pages/PublicEventProjectsPage"));
const PublicEventCollaboratorsPage = lazy(() => import("@/features/main/pages/PublicEventCollaboratorsPage"));

import { PublicEventPaths } from "@/features/main/constants/publicEventPaths";


const PublicEventDetailsRoutes: RouteObject = {
  // ":slug" (slug do servidor, {nome}-{hash8}) — encaixa sob /eventos
  path: PublicEventPaths.VIEW,
  element: <PublicEventDetailsPageStructure />,
  children: [
    // /eventos/:slug → redireciona para /detalhes
    {
      index: true,
      element: <Navigate to={PublicEventPaths.DETAILS} replace />,
    },

    // /eventos/:slug/detalhes
    {
      path: PublicEventPaths.DETAILS,
      element: <PublicEventDetailsPage />,
    },

    // /eventos/:slug/disciplinas
    {
      path: PublicEventPaths.DISCIPLINES,
      element: <PublicEventDisciplinesPage />,
    },

    // /eventos/:slug/projetos
    {
      path: PublicEventPaths.PROJECTS,
      element: <PublicEventProjectsPage />,
    },

    // /eventos/:slug/colaboradores
    {
      path: PublicEventPaths.COLLABORATORS,
      element: <PublicEventCollaboratorsPage />,
    },
  ],
};

export default PublicEventDetailsRoutes;