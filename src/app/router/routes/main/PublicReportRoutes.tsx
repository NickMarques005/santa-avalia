import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { PublicReportPaths } from "@/features/reports/constants/publicReportPaths";

// Magic link de relatório compartilhado — público, sem
// login. O backend gera `${FRONTEND_BASE_URL}/relatorio/{token}`.
const PublicReportRoutes: RouteObject[] = [
  {
    path: PublicReportPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      // /relatorio/:token — resolve o token e dispara o download
      { path: PublicReportPaths.VIEW, lazy: lazyPage(() => import("@/features/reports/pages/PublicReportSharePage")) },
    ],
  },
];

export default PublicReportRoutes;
