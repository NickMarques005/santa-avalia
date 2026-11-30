import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import { CompleteHelpPaths, HelpSubPaths } from "@/shared/constants/paths/main/helpPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";

const HelpRoutes: RouteObject[] = [
  {
    path: CompleteHelpPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      { index: true,                    lazy: lazyPage(() => import("@/features/help/pages/HelpCenterPage/HelpCenterPage")) },
      { path: HelpSubPaths.FAQ,         lazy: lazyPage(() => import("@/features/help/pages/HelpFaqPage")) },
      { path: HelpSubPaths.CONTACT,     lazy: lazyPage(() => import("@/features/help/pages/HelpContactPage/HelpContactPage")) },
    ],
  },
];

export default HelpRoutes;