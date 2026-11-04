import { lazy } from "react";
import { Navigate, Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import { TemplateSelectionProvider } from "@/features/templates/contexts/TemplateSelectionContext";

const TemplatesStructure       = lazy(() => import("@/features/desktop/subfeatures/library/templates/components/TemplatesStructure"));
const FormTemplatesPage        = lazy(() => import("@/features/desktop/subfeatures/library/templates/pages/FormTemplatesPage"));
const FormTemplateDetailsPage  = lazy(() => import("@/features/desktop/subfeatures/library/templates/pages/FormTemplateDetailsPage"));
const DisciplineTemplatesPage  = lazy(() => import("@/features/desktop/subfeatures/library/templates/pages/DisciplineTemplatesPage"));
const ReportTemplatesPage      = lazy(() => import("@/features/desktop/subfeatures/library/templates/pages/ReportTemplatesPage"));

const TemplatesRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.LIBRARY_TEMPLATES,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["administrador", "gerente"]}>
        <TemplateSelectionProvider>
          <Outlet />
        </TemplateSelectionProvider>
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      { index: true,          element: <Navigate to={`${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios`} replace /> },
      { path: "formularios",  element: <TemplatesStructure>{({ search }) => <FormTemplatesPage search={search} />}</TemplatesStructure> },
      // Fora de TemplatesStructure de propósito — página de detalhe não usa
      // as abas/toolbar/busca da biblioteca, só a visualização do template.
      { path: "formularios/:id", element: <FormTemplateDetailsPage /> },
      { path: "disciplinas",  element: <TemplatesStructure>{({ search }) => <DisciplineTemplatesPage search={search} />}</TemplatesStructure> },
      { path: "relatorios",   element: <TemplatesStructure>{({ search }) => <ReportTemplatesPage search={search} />}</TemplatesStructure> },
    ],
  },
];

export default TemplatesRoutes;