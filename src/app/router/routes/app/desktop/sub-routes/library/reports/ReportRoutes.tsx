import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import ReportsStructure from "@/features/desktop/sub-features/library/reports/components/ReportsStructure/component";
import ReportsOverviewPage from "@/features/desktop/sub-features/library/reports/pages/ReportsOverviewPage";
import ReportDetailsPage from "@/features/desktop/sub-features/library/reports/pages/ReportDetailsPage";

const ReportsRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.LIBRARY_REPORTS,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
        <ReportsStructure />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      {
        index: true,
        element: <ReportsOverviewPage />,
      },
      {
        // rota detalhe de relatório
        path: ":reportId",
        element: <ReportDetailsPage />,
      },
    ],
  },
];

export default ReportsRoutes;