import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import { CompleteHelpPaths, HelpSubPaths } from "@/shared/constants/paths/main/helpPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";

const HelpCenterPage  = lazy(() => import("@/features/help/pages/HelpCenterPage/HelpCenterPage"));
const HelpContactPage = lazy(() => import("@/features/help/pages/HelpContactPage/HelpContactPage"));
const HelpFaqPage     = lazy(() => import("@/features/help/pages/HelpFaqPage"));

const HelpRoutes: RouteObject[] = [
  {
    path: CompleteHelpPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      { index: true,                    element: <HelpCenterPage /> },
      { path: HelpSubPaths.FAQ,         element: <HelpFaqPage /> },
      { path: HelpSubPaths.CONTACT,     element: <HelpContactPage /> },
    ],
  },
];

export default HelpRoutes;