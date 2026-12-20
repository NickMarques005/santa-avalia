import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Outlet, RouteObject } from "react-router-dom";
import { FormBuilderPaths } from "@/shared/constants/paths/app/form-builder/formBuilderPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import BuilderCurrentFormRoutes from "./sub-routes/BuilderCurrentFormRoutes";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import { FORM_EDITOR_ROLES } from "@/shared/utils/permissions/formEditorRole";

const FormBuilderRoutes: RouteObject[] = [
  {
    path: FormBuilderPaths.ROOT,
    lazy: lazyPage(() => import("@/features/form-builder/components/FormFrameStructure")),
    errorElement: <NotFoundErrorPage />,
    children: [
      // Início e resultados do Form Builder: só Gerente ou acima. O Avaliador só abre o form do evento (leitura).
      {
        element: (
          <ProtectedUserRoleRouteWrapper requiredRoles={FORM_EDITOR_ROLES}>
            <Outlet />
          </ProtectedUserRoleRouteWrapper>
        ),
        children: [
          { index: true, lazy: lazyPage(() => import("@/features/form-builder/pages/FormBuilderOverviewPage")) },
          { path: FormBuilderPaths.FORM_RESULTS, lazy: lazyPage(() => import("@/features/form-builder/pages/FormResultsPage")) },
        ],
      },
      { path: `${FormBuilderPaths.BUILD_FORM}/:id`, ...BuilderCurrentFormRoutes },
      // Link de visualização somente-leitura (`type:"single"`) — sibling,
      // não aninhado em BuilderCurrentFormRoutes: aquela subárvore carrega
      // por :id via o store Zustand completo (CurrentBuildFormProvider),
      // caminho errado pra um form resolvido por token, possivelmente de
      // outro dono. `FormViewByTokenPage` renderiza `FormViewRenderer`
      // direto (sem Outlet/store), então não precisa de rota filha.
      {
        path: `${FormBuilderPaths.VIEW_BY_TOKEN}/:viewToken`,
        lazy: lazyPage(() => import("@/features/form-builder/pages/FormViewByTokenPage")),
      },
    ],
  },
];

export default FormBuilderRoutes;