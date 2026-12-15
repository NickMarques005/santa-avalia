import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { CompletePublicProjectPaths, PublicProjectPaths } from "@/features/main/constants/publicProjectPaths";

const PublicProjectRoutes: RouteObject[] = [
  {
    path: CompletePublicProjectPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      // /projetos — landing com premiados por evento + preview dos últimos projetos
      { index: true, lazy: lazyPage(() => import("@/features/main/pages/PublicProjectsLandingPage")) },

      // /projetos/todos — listagem completa com busca e filtro por evento
      {
        path: PublicProjectPaths.ALL,
        lazy: lazyPage(() => import("@/features/main/pages/AllProjectsPage")),
      },

      // /projetos/:slug — página de detalhes do projeto
      {
        path: PublicProjectPaths.VIEW,
        lazy: lazyPage(() => import("@/features/main/components/PublicProjectDetailsStructure")),
      },
    ],
  },
];

export default PublicProjectRoutes;