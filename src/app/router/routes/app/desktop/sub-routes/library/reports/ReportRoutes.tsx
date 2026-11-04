import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

const ReportsStructure = lazy(() => import("@/features/desktop/subfeatures/library/reports/components/ReportsStructure/ReportsStructure"));
const ReportsOverviewPage = lazy(() => import("@/features/desktop/subfeatures/library/reports/pages/ReportsOverviewPage"));
const CreateReportPage = lazy(() => import("@/features/desktop/subfeatures/library/reports/pages/CreateReportPage"));
const ReportDetailsPage = lazy(() => import("@/features/desktop/subfeatures/library/reports/pages/ReportDetailsPage"));

const ReportsRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.LIBRARY_REPORTS,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
        <ReportsStructure />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      { index: true, element: <ReportsOverviewPage /> },
      { path: "criar", element: <CreateReportPage /> },
      { path: ":reportId", element: <ReportDetailsPage /> },
    ],
  },
];

export default ReportsRoutes;