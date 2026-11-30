import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Navigate, RouteObject } from "react-router-dom";

import { PublicEventPaths } from "@/features/main/constants/publicEventPaths";

const PublicEventDetailsRoutes: RouteObject = {
  // ":slug" (slug do servidor, {nome}-{hash8}) — encaixa sob /eventos
  path: PublicEventPaths.VIEW,
  lazy: lazyPage(() => import("@/features/main/components/PublicEventDetailsStructure")),
  children: [
    // /eventos/:slug → redireciona para /detalhes
    {
      index: true,
      element: <Navigate to={PublicEventPaths.DETAILS} replace />,
    },

    // /eventos/:slug/detalhes
    {
      path: PublicEventPaths.DETAILS,
      lazy: lazyPage(() => import("@/features/main/pages/PublicEventDetailsPage")),
    },

    // /eventos/:slug/disciplinas
    {
      path: PublicEventPaths.DISCIPLINES,
      lazy: lazyPage(() => import("@/features/main/pages/PublicEventDisciplinesPage")),
    },

    // /eventos/:slug/projetos
    {
      path: PublicEventPaths.PROJECTS,
      lazy: lazyPage(() => import("@/features/main/pages/PublicEventProjectsPage")),
    },

    // /eventos/:slug/colaboradores
    {
      path: PublicEventPaths.COLLABORATORS,
      lazy: lazyPage(() => import("@/features/main/pages/PublicEventCollaboratorsPage")),
    },
  ],
};

export default PublicEventDetailsRoutes;