import { Navigate, RouteObject } from "react-router-dom";
import { CompleteProfilePaths, ProfilePaths } from "@/shared/constants/paths/main/profilePaths";
import ViewedProfilePage from "@/features/profile/pages/ViewedProfilePage";
import DefaultStructure from "@/features/app/components/DefaultStructure";
import MainPaths from "@/shared/constants/paths/mainPaths";

const ProfileRoutes: RouteObject[] = [
    {
        path: CompleteProfilePaths.ROOT,
        element: <DefaultStructure />,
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