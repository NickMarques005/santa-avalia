import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Navigate, Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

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
      { index: true, lazy: lazyPage(() => import("@/features/presentations/pages/MyPresentationsPage")) },
      {
        path: ":presentationId",
        lazy: lazyPage(() => import("@/features/presentations/components/PresentationStructure/PresentationStructure")),
        children: [
          { index: true, element: <Navigate to="geral" replace /> },
          { path: "geral", lazy: lazyPage(() => import("@/features/presentations/pages/PresentationGeneralPage")) },
          { path: "resultados", lazy: lazyPage(() => import("@/features/presentations/pages/PresentationResultsPage")) },
          { path: "recursos", lazy: lazyPage(() => import("@/features/presentations/pages/PresentationResourcesPage")) },
          { path: "configuracoes", lazy: lazyPage(() => import("@/features/presentations/pages/PresentationSettingsPage")) },
        ],
      },
    ],
  },
];

export default MyPresentationRoutes;
