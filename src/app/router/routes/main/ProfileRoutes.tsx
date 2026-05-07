import { Navigate, RouteObject } from "react-router-dom";
import { lazy } from "react";
import { CompleteProfilePaths, ProfilePaths } from "@/shared/constants/paths/main/profilePaths";
const ViewedProfilePage = lazy(() => import("@/features/profile/pages/ViewedProfilePage"));
import MainPaths from "@/shared/constants/paths/mainPaths";

const ProfileRoutes: RouteObject[] = [
    {
        path: CompleteProfilePaths.ROOT,
        children: [
            { index: true, element: <Navigate to={MainPaths.COLLABORATORS} replace /> },
            {
                path: ProfilePaths.VIEW,
                element: <ViewedProfilePage />,
            },
        ],
    },
];

export default ProfileRoutes;