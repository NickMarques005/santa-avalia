import { lazy } from "react";
import { Navigate, Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

const TemplatesStructure       = lazy(() => import("@/features/desktop/subfeatures/library/templates/components/TemplatesStructure"));
const FormTemplatesPage        = lazy(() => import("@/features/desktop/subfeatures/library/templates/pages/FormTemplatesPage"));
const DisciplineTemplatesPage  = lazy(() => import("@/features/desktop/subfeatures/library/templates/pages/DisciplineTemplatesPage"));
const ReportTemplatesPage      = lazy(() => import("@/features/desktop/subfeatures/library/templates/pages/ReportTemplatesPage"));

const TemplatesRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.LIBRARY_TEMPLATES,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["administrador", "gerente"]}>
        <Outlet />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      { index: true,          element: <Navigate to={`${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios`} replace /> },
      { path: "formularios",  element: <TemplatesStructure><FormTemplatesPage /></TemplatesStructure> },
      { path: "disciplinas",  element: <TemplatesStructure><DisciplineTemplatesPage /></TemplatesStructure> },
      { path: "relatorios",   element: <TemplatesStructure><ReportTemplatesPage /></TemplatesStructure> },
    ],
  },
];

export default TemplatesRoutes;