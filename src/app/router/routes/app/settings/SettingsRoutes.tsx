import { Navigate, RouteObject } from "react-router-dom";

import ProfileSettingsPage from "@/features/settings/pages/ProfileSettingsPage";
import SettingsPageStructure from "@/features/settings/components/SettingsStructure/layout";
import { SettingsPaths } from "@/resources/paths/app/settingsPaths";

const SettingsRoutes: RouteObject[] = [
    {
        path: SettingsPaths.ROOT.replace("/", ""),
        element: <SettingsPageStructure />, 
        children: [
            { index: true, element: <Navigate to={SettingsPaths.PROFILE} replace /> },
            {
                path: SettingsPaths.PROFILE.replace(`${SettingsPaths.ROOT}/`, ""),
                element: <ProfileSettingsPage />,
            },
        ],
    }
];

export default SettingsRoutes;