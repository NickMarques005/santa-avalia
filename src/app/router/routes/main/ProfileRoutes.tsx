import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Navigate, RouteObject } from "react-router-dom";
import { CompleteProfilePaths, ProfilePaths } from "@/shared/constants/paths/main/profilePaths";
import MainPaths from "@/shared/constants/paths/mainPaths";

const ProfileRoutes: RouteObject[] = [
    {
        path: CompleteProfilePaths.ROOT,
        children: [
            { index: true, element: <Navigate to={MainPaths.COLLABORATORS} replace /> },
            {
                path: ProfilePaths.VIEW,
                lazy: lazyPage(() => import("@/features/profile/pages/ViewedProfilePage")),
            },
        ],
    },
];

export default ProfileRoutes;