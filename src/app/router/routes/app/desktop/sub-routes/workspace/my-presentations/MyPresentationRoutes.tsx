import { lazy } from "react";
import { Navigate, Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

const MyPresentationsPage = lazy(() => import("@/features/presentations/pages/MyPresentationsPage"));
const PresentationStructure = lazy(() => import("@/features/presentations/components/PresentationStructure/PresentationStructure"));
const PresentationGeneralPage = lazy(() => import("@/features/presentations/pages/PresentationGeneralPage"));
const PresentationResultsPage = lazy(() => import("@/features/presentations/pages/PresentationResultsPage"));
const PresentationResourcesPage = lazy(() => import("@/features/presentations/pages/PresentationResourcesPage"));
const PresentationSettingsPage = lazy(() => import("@/features/presentations/pages/PresentationSettingsPage"));

// "Minhas apresentações" + a página de cada uma (geral/resultados/recursos/configurações). A apresentação acontece na
// mesma página — sem rota "ao vivo" e sem rota global de apresentações.
const MyPresentationRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.WORKSPACE_MY_PRESENTATIONS,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
        <Outlet />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      { index: true, element: <MyPresentationsPage /> },
      {
        path: ":presentationId",
        element: <PresentationStructure />,
        children: [
          { index: true, element: <Navigate to="geral" replace /> },
          { path: "geral", element: <PresentationGeneralPage /> },
          { path: "resultados", element: <PresentationResultsPage /> },
          { path: "recursos", element: <PresentationResourcesPage /> },
          { path: "configuracoes", element: <PresentationSettingsPage /> },
        ],
      },
    ],
  },
];

export default MyPresentationRoutes;
