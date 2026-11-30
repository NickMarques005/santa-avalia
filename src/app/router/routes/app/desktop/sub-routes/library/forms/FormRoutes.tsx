import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Navigate, Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import { FORMS_BIN_SLUG, FORMS_DEFAULT_TAB, FORMS_TAB_SLUG } from "@/features/form/constants/formOverview.constants";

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
      // Lixeira (forms individuais do usuário) — segmento estático, vence o `:tab`
      {
        path: FORMS_BIN_SLUG,
        lazy: lazyPage(() => import("@/features/form/pages/FormBinPage"), {
          render: (FormBinPage) => (
            <FormBinPage
              backTo={`${CompleteDesktopPaths.LIBRARY_FORMS}/${FORMS_TAB_SLUG.mine}`}
              backLabel="Voltar para Meus formulários"
            />
          ),
        }),
      },
      // Uma única rota `:tab` (público/meus/projetos): trocar de aba não remonta a página.
      { path: ":tab", lazy: lazyPage(() => import("@/features/desktop/subfeatures/library/forms/pages/OverviewFormsPage")) },
    ],
  },
];

export default FormRoutes;