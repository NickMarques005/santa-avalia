import { RouteObject } from "react-router-dom";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { CompletePublicProjectPaths, PublicProjectPaths } from "@/shared/constants/paths/main/publicProjectPaths";
import { lazy } from "react";
const PublicProjectsLandingPage    = lazy(() => import("@/features/main/pages/PublicProjectsLandingPage"));
const AllProjectsPage              = lazy(() => import("@/features/main/pages/AllProjectsPage"));
const PublicProjectDetailsStructure = lazy(() => import("@/features/main/components/PublicProjectDetailsStructure"));

const PublicProjectRoutes: RouteObject[] = [
  {
    path: CompletePublicProjectPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      // /projetos — landing com ranking por evento + preview dos últimos projetos
      { index: true, element: <PublicProjectsLandingPage /> },

      // /projetos/todos — listagem completa com busca e filtro por evento
      {
        path: PublicProjectPaths.ALL,
        element: <AllProjectsPage />,
      },

      // /projetos/:slug — página de detalhes do projeto
      {
        path: PublicProjectPaths.VIEW,
        element: <PublicProjectDetailsStructure />,
      },
    ],
  },
];

export default PublicProjectRoutes;