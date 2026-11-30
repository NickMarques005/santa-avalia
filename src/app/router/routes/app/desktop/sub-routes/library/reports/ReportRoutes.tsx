import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

const ReportsRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.LIBRARY_REPORTS,
    lazy: lazyPage(() => import("@/features/desktop/subfeatures/library/reports/components/ReportsStructure/ReportsStructure"), {
      render: (ReportsStructure) => (
        <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
          <ReportsStructure />
        </ProtectedUserRoleRouteWrapper>
      ),
    }),
    children: [
      { index: true, lazy: lazyPage(() => import("@/features/desktop/subfeatures/library/reports/pages/ReportsOverviewPage")) },
      { path: "criar", lazy: lazyPage(() => import("@/features/desktop/subfeatures/library/reports/pages/CreateReportPage")) },
      { path: ":reportId", lazy: lazyPage(() => import("@/features/desktop/subfeatures/library/reports/pages/ReportDetailsPage")) },
    ],
  },
];

export default ReportsRoutes;