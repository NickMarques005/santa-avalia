import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { PublicReportPaths } from "@/features/reports/constants/publicReportPaths";

const PublicReportSharePage = lazy(() => import("@/features/reports/pages/PublicReportSharePage"));

// Magic link de relatório compartilhado (RDN Relatórios §10) — público, sem
// login. O backend gera `${FRONTEND_BASE_URL}/relatorio/{token}`.
const PublicReportRoutes: RouteObject[] = [
  {
    path: PublicReportPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      // /relatorio/:token — resolve o token e dispara o download
      { path: PublicReportPaths.VIEW, element: <PublicReportSharePage /> },
    ],
  },
];

export default PublicReportRoutes;
