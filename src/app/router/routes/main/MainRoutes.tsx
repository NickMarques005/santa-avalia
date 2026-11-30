import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import MainPaths from "@/shared/constants/paths/mainPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import PublicEventRoutes from "./PublicEventRoutes";
import PublicProjectRoutes from "./PublicProjectRoutes";
import PublicReportRoutes from "./PublicReportRoutes";
import PublicEvaluationRoutes from "./PublicEvaluationRoutes";
import ProfileRoutes from "./ProfileRoutes";
import DocumentationRoutes from "./DocumentationRoutes";
import HelpRoutes from "./HelpRoutes";
import LegalRoutes from "./LegalRoutes";

const relative = (p: string) => p.replace(/^\/+/, "");

const MainRoutes: RouteObject[] = [
  {
    path: MainPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      // Layout hero — home
      {
        lazy: lazyPage(() => import("@/features/main/components/MainStructure"), { exportName: "MainStructure" }),
        children: [{ index: true, lazy: lazyPage(() => import("@/features/main/pages/MainPage")) }],
      },

      // Layout padrão — secundárias + eventos + projetos + perfil
      {
        lazy: lazyPage(() => import("@/features/app/components/DefaultStructure")),
        errorElement: <NotFoundErrorPage />,
        children: [
          { path: relative(MainPaths.ABOUT), lazy: lazyPage(() => import("@/features/main/pages/AboutPage")) },
          {
            path: relative(MainPaths.COLLABORATORS),
            lazy: lazyPage(() => import("@/features/main/pages/CollaboratorsPage")),
          },
          ...PublicEventRoutes,
          ...PublicProjectRoutes,
          ...PublicReportRoutes,
          ...ProfileRoutes,
        ],
      },

      // Sem layout — avaliador externo (magic link): página cheia, sem header/menu do app
      ...PublicEvaluationRoutes,

      // Layout de suporte — documentação + ajuda + documentos legais
      {
        lazy: lazyPage(() => import("@/features/app/components/SupportStructure")),
        errorElement: <NotFoundErrorPage />,
        children: [...DocumentationRoutes, ...HelpRoutes, ...LegalRoutes],
      },
    ],
  },
];

export default MainRoutes;
