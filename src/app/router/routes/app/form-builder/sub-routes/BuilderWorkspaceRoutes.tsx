import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Outlet, RouteObject } from "react-router-dom";
import { BuildFormSubPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import { FORM_EDITOR_ROLES } from "@/shared/utils/permissions/formEditorRole";

const BuilderWorkspaceRoutes: RouteObject = {
  lazy: lazyPage(() => import("@/features/form-builder/components/FormBuilderWorkspaceStructure")),
  children: [
    {
      index: true,
      lazy: lazyPage(() => import("@/features/form-builder/pages/BuildFormMainPage")),
    },
    // Templates, Recentes e Configurações são de quem edita formulários (Gerente ou acima)
    {
      element: (
        <ProtectedUserRoleRouteWrapper requiredRoles={FORM_EDITOR_ROLES}>
          <Outlet />
        </ProtectedUserRoleRouteWrapper>
      ),
      children: [
        {
          path: BuildFormSubPaths.TEMPLATES,
          lazy: lazyPage(() => import("@/features/form-builder/pages/BuildFormTemplatesPage")),
        },
        {
          path: BuildFormSubPaths.RECENT,
          lazy: lazyPage(() => import("@/features/form-builder/pages/BuildFormRecentPage")),
        },
        {
          path: BuildFormSubPaths.SETTINGS,
          lazy: lazyPage(() => import("@/features/form-builder/pages/BuildFormSettingsPage")),
        },
      ],
    },
  ],
};

export default BuilderWorkspaceRoutes;