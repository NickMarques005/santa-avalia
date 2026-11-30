import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Navigate, Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import { TemplateSelectionProvider } from "@/features/templates/contexts/TemplateSelectionContext";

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
        lazy: lazyPage(() => import("@/features/desktop/subfeatures/library/templates/components/TemplatesStructure")),
        children: [
          { path: "formularios", lazy: lazyPage(() => import("@/features/desktop/subfeatures/library/templates/pages/FormTemplatesPage")) },
          { path: "disciplinas", lazy: lazyPage(() => import("@/features/desktop/subfeatures/library/templates/pages/DisciplineTemplatesPage")) },
          { path: "relatorios",  lazy: lazyPage(() => import("@/features/desktop/subfeatures/library/templates/pages/ReportTemplatesPage")) },
        ],
      },
      // Fora de TemplatesStructure de propósito — página de detalhe não usa
      // as abas/toolbar/busca da biblioteca, só a visualização do template.
      { path: "formularios/:id", lazy: lazyPage(() => import("@/features/desktop/subfeatures/library/templates/pages/FormTemplateDetailsPage")) },
    ],
  },
];

export default TemplatesRoutes;