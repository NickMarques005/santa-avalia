import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import ProtectedUserRoleRouteWrapper from "../../protected/ProtectedUserRoleRouteWrapper";
import { AdminSubRoutes } from "./sub-routes/AdminSubRoutes";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { AdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";

const AdminPageStructure = lazy(() => import("@/features/admin/components/AdminStructure"));

const AdminRoutes: RouteObject[] = [
    {
        path: AdminPaths.ROOT,
        element: (
            <ProtectedUserRoleRouteWrapper variant={"admin"} requiredRoles={["administrador"]}>
                <AdminPageStructure />
            </ProtectedUserRoleRouteWrapper>
        ),
        errorElement: <NotFoundErrorPage />,
        children: AdminSubRoutes,
    },
];

export default AdminRoutes;