import { lazy } from "react";
import { Navigate, Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import { FORMS_DEFAULT_TAB, FORMS_TAB_SLUG } from "@/features/form/constants/formOverview.constants";

const OverviewFormsPage = lazy(
  () => import("@/features/desktop/subfeatures/library/forms/pages/OverviewFormsPage"),
);

const FormRoutes: RouteObject[] = [
  // Os formulários saíram da Área Pessoal para a Biblioteca — links salvos continuam funcionando.
  { path: CompleteDesktopPaths.WORKSPACE_MY_FORMS_LEGACY, element: <Navigate to={CompleteDesktopPaths.LIBRARY_FORMS} replace /> },
  {
    path: CompleteDesktopPaths.LIBRARY_FORMS,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["administrador", "gerente"]}>
        <Outlet />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      { index: true, element: <Navigate to={FORMS_TAB_SLUG[FORMS_DEFAULT_TAB]} replace /> },
      // Uma única rota `:tab` (público/meus/projetos): trocar de aba não remonta a página.
      { path: ":tab", element: <OverviewFormsPage /> },
    ],
  },
];

export default FormRoutes;