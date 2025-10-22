// src/features/desktop/routes/library/TemplatesRoutes.tsx
import { Navigate, Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import TemplatesStructure from "@/features/desktop/sub-features/library/templates/components/TemplatesStructure";
import FormTemplatesPage from "@/features/desktop/sub-features/library/templates/pages/FormTemplatesPage";
import DisciplineTemplatesPage from "@/features/desktop/sub-features/library/templates/pages/DisciplineTemplatesPage";
import ReportTemplatesPage from "@/features/desktop/sub-features/library/templates/pages/ReportTemplatesPage";

const TemplatesRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.LIBRARY_TEMPLATES,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["administrador", "gerente"]}>
        <Outlet />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      { index: true, element: <Navigate to={`${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios`} replace /> },

      {
        path: "formularios",
        element: (
          <TemplatesStructure>
            <FormTemplatesPage />
          </TemplatesStructure>
        ),
      },
      {
        path: "disciplinas",
        element: (
          <TemplatesStructure>
            <DisciplineTemplatesPage />
          </TemplatesStructure>
        ),
      },
      {
        path: "relatorios",
        element: (
          <TemplatesStructure>
            <ReportTemplatesPage />
          </TemplatesStructure>
        ),
      },
    ],
  },
];

export default TemplatesRoutes;