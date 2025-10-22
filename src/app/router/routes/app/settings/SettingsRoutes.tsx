import { Navigate, RouteObject } from "react-router-dom";

import ProfileSettingsPage from "@/features/settings/pages/ProfileSettingsPage/page";
import { CompleteSettingsPaths, SettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import SettingsStructure from "@/features/settings/components/SettingsStructure";
import AccountSettingsPage from "@/features/settings/pages/AccountSettingsPage";
import LoginMethodsSettingsPage from "@/features/settings/pages/LoginMethodsSettingsPage";
import SecurityAccessSettingsPage from "@/features/settings/pages/SecurityAccessSettingsPage";
import PasswordSettingsPage from "@/features/settings/pages/PasswordSettingsPage";
import SessionsSettingsPage from "@/features/settings/pages/SessionsSettingsPage";
import NotificationsSettingsPage from "@/features/settings/pages/NotificationsSettingsPage";
import MonitoringSettingsPage from "@/features/settings/pages/MonitoringSettingsPage";
import HelpSettingsPage from "@/features/settings/pages/HelpSettingsPage";

const SettingsRoutes: RouteObject[] = [
    {
        path: SettingsPaths.ROOT.replace("/", ""),
        element: <SettingsStructure />,
        children: [
            { index: true, element: <Navigate to={CompleteSettingsPaths.PROFILE} replace /> },

            // Perfil e Conta
            { path: SettingsPaths.PROFILE, element: <ProfileSettingsPage /> },
            { path: SettingsPaths.ACCOUNT_MANAGEMENT, element: <AccountSettingsPage /> },
            { path: SettingsPaths.LOGIN_METHODS, element: <LoginMethodsSettingsPage /> },

            // Autenticação
            { path: SettingsPaths.SECURITY, element: <SecurityAccessSettingsPage /> },
            { path: SettingsPaths.AUTHENTICATION, element: <PasswordSettingsPage /> },
            { path: SettingsPaths.SESSIONS, element: <SessionsSettingsPage /> },

            // Preferências
            { path: SettingsPaths.NOTIFICATIONS, element: <NotificationsSettingsPage /> },
            { path: SettingsPaths.MONITORING, element: <MonitoringSettingsPage /> },
            { path: SettingsPaths.THEME, element: <div /> },

            // Suporte
            { path: SettingsPaths.HELP, element: <HelpSettingsPage /> },
            { path: SettingsPaths.LEGAL, element: <div /> },
        ],
    }
];

export default SettingsRoutes;