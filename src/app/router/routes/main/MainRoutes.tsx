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
import { lazy } from "react";

const MainStructure = lazy(() =>
  import("@/features/main/components/MainStructure").then((m) => ({ default: m.MainStructure })),
);
const DefaultStructure = lazy(() => import("@/features/app/components/DefaultStructure"));
const SupportStructure = lazy(() => import("@/features/app/components/SupportStructure"));

const MainPage = lazy(() => import("@/features/main/pages/MainPage"));
const AboutPage = lazy(() => import("@/features/main/pages/AboutPage"));
const CollaboratorsPage = lazy(
  () => import("@/features/main/pages/CollaboratorsPage"),
);

const relative = (p: string) => p.replace(/^\/+/, "");

const MainRoutes: RouteObject[] = [
  {
    path: MainPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      // Layout hero — home
      {
        element: <MainStructure />,
        children: [{ index: true, element: <MainPage /> }],
      },

      // Layout padrão — secundárias + eventos + projetos + perfil
      {
        element: <DefaultStructure />,
        errorElement: <NotFoundErrorPage />,
        children: [
          { path: relative(MainPaths.ABOUT), element: <AboutPage /> },
          {
            path: relative(MainPaths.COLLABORATORS),
            element: <CollaboratorsPage />,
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
        element: <SupportStructure />,
        errorElement: <NotFoundErrorPage />,
        children: [...DocumentationRoutes, ...HelpRoutes, ...LegalRoutes],
      },
    ],
  },
];

export default MainRoutes;
