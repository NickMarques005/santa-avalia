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
      // Abas da biblioteca: TemplatesStructure é o layout (sem path próprio) e cada aba é uma página no <Outlet/>.
      {
        element: <TemplatesStructure />,
        children: [
          { path: "formularios", element: <FormTemplatesPage /> },
          { path: "disciplinas", element: <DisciplineTemplatesPage /> },
          { path: "relatorios",  element: <ReportTemplatesPage /> },
        ],
      },
      // Fora de TemplatesStructure de propósito — página de detalhe não usa
      // as abas/toolbar/busca da biblioteca, só a visualização do template.
      { path: "formularios/:id", element: <FormTemplateDetailsPage /> },
    ],
  },
];

export default TemplatesRoutes;