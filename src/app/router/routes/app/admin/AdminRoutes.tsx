import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import ProtectedUserRoleRouteWrapper from "../../protected/ProtectedUserRoleRouteWrapper";
import { AdminSubRoutes } from "./sub-routes/AdminSubRoutes";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { AdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";

const AdminRoutes: RouteObject[] = [
    {
        path: AdminPaths.ROOT,
        lazy: lazyPage(() => import("@/features/admin/components/AdminStructure"), {
          render: (AdminPageStructure) => (
            <ProtectedUserRoleRouteWrapper requiredRoles={["administrador"]}>
                <AdminPageStructure />
            </ProtectedUserRoleRouteWrapper>
          ),
        }),
        errorElement: <NotFoundErrorPage />,
        children: AdminSubRoutes,
    },
];

export default AdminRoutes;