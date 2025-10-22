import { RouteObject } from "react-router-dom";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { MainStructure } from "@/features/main/components/MainStructure";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import MainPage from "@/features/main/pages/MainPage";
import AboutPage from "@/features/main/pages/AboutPage";
import HelpPage from "@/features/main/pages/HelpPage";
import CollaboratorsPage from "@/features/main/pages/CollaboratorsPage";
import DefaultStructure from "@/features/app/components/DefaultStructure";
import ProfileRoutes from "./profile/ProfileRoutes";
import PublicEventRoutes from "./public-event/PublicEventRoutes";

const relative = (p: string) => p.replace(/^\/+/, "");

const MainRoutes: RouteObject[] = [
  {
    path: MainPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      // Layout/principal específico para a MainPage
      {
        element: <MainStructure />,
        children: [
          { index: true, element: <MainPage /> },
        ],
      },

      // Layout padrão (DefaultStructure)
      {
        element: <DefaultStructure />,
        children: [
          { path: relative(MainPaths.PROJECTS), element: <>Projetos Públicos</> }, // "/projetos"}
          { path: relative(MainPaths.ABOUT), element: <AboutPage /> }, // "/sobre"
          { path: relative(MainPaths.HELP), element: <HelpPage /> }, // "/ajuda"
          { path: relative(MainPaths.COLLABORATORS), element: <CollaboratorsPage /> }, // "/colaboradores"
        ],
      },
      // rotas públicas de /eventos
      ...PublicEventRoutes,

      // rotas de /perfil
      ...ProfileRoutes,
    ],
  },
];

export default MainRoutes;