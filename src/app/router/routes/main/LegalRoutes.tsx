import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import MainPaths from "@/shared/constants/paths/mainPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";

const LegalDocumentPage = lazy(() => import("@/features/legal/pages/LegalDocumentPage"));

const relative = (p: string) => p.replace(/^\/+/, "");

const LegalRoutes: RouteObject[] = [
  {
    path: relative(MainPaths.TERMS),
    element: <LegalDocumentPage documentKey="terms" />,
    errorElement: <NotFoundErrorPage />,
  },
  {
    path: relative(MainPaths.PRIVACY),
    element: <LegalDocumentPage documentKey="privacy" />,
    errorElement: <NotFoundErrorPage />,
  },
  {
    path: relative(MainPaths.COOKIES),
    element: <LegalDocumentPage documentKey="cookies" />,
    errorElement: <NotFoundErrorPage />,
  },
];

export default LegalRoutes;
