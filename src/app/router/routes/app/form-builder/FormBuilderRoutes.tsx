import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import { FormBuilderPaths } from "@/shared/constants/paths/app/form-builder/formBuilderPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import BuilderCurrentFormRoutes from "./sub-routes/BuilderCurrentFormRoutes";

const FormFrameStructure = lazy(() => import("@/features/form-builder/components/FormFrameStructure"));
const FormBuilderOverviewPage = lazy(() => import("@/features/form-builder/pages/FormBuilderOverviewPage"));
const FormResultsPage = lazy(() => import("@/features/form-builder/pages/FormResultsPage"));
const FormViewByTokenPage = lazy(() => import("@/features/form-builder/pages/FormViewByTokenPage"));

const FormBuilderRoutes: RouteObject[] = [
  {
    path: FormBuilderPaths.ROOT,
    element: <FormFrameStructure />,
    errorElement: <NotFoundErrorPage />,
    children: [
      { index: true, element: <FormBuilderOverviewPage /> },
      { path: `${FormBuilderPaths.BUILD_FORM}/:id`, ...BuilderCurrentFormRoutes },
      { path: FormBuilderPaths.FORM_RESULTS, element: <FormResultsPage /> },
      // Link de visualização somente-leitura (`type:"single"`) — sibling,
      // não aninhado em BuilderCurrentFormRoutes: aquela subárvore carrega
      // por :id via o store Zustand completo (CurrentBuildFormProvider),
      // caminho errado pra um form resolvido por token, possivelmente de
      // outro dono. `FormViewByTokenPage` renderiza `FormViewRenderer`
      // direto (sem Outlet/store), então não precisa de rota filha.
      {
        path: `${FormBuilderPaths.VIEW_BY_TOKEN}/:viewToken`,
        element: <FormViewByTokenPage />,
      },
    ],
  },
];

export default FormBuilderRoutes;