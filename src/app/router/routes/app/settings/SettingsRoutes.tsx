import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";
import {
  CompleteSettingsPaths,
  SettingsPaths,
} from "@/shared/constants/paths/app/settings/settingsPaths";

const SettingsStructure = lazy(() => import("@/features/settings/components/SettingsStructure"));

const ProfileSettingsPage = lazy(
  () =>
    import("@/features/settings/pages/ProfileSettingsPage/ProfileSettingsPage"),
);
const AccountSettingsPage = lazy(
  () => import("@/features/settings/pages/AccountSettingsPage"),
);
const LoginMethodsSettingsPage = lazy(
  () => import("@/features/settings/pages/LoginMethodsSettingsPage"),
);
const PasswordSettingsPage = lazy(
  () => import("@/features/settings/pages/PasswordSettingsPage"),
);
const SessionsSettingsPage = lazy(
  () => import("@/features/settings/pages/SessionsSettingsPage"),
);
const NotificationsSettingsPage = lazy(
  () => import("@/features/settings/pages/NotificationsSettingsPage"),
);
const FormBuilderGlobalSettingsPage = lazy(
  () => import("@/features/settings/pages/FormBuilderGlobalSettingsPage"),
);
const HelpSettingsPage = lazy(
  () => import("@/features/settings/pages/HelpSettingsPage"),
);
const LegalSettingsPage = lazy(
  () => import("@/features/settings/pages/LegalSettingsPage"),
);

const SettingsRoutes: RouteObject[] = [
  {
    path: SettingsPaths.ROOT.replace("/", ""),
    element: <SettingsStructure />,
    children: [
      {
        index: true,
        element: <Navigate to={CompleteSettingsPaths.PROFILE} replace />,
      },

      // Perfil e Conta
      { path: SettingsPaths.PROFILE, element: <ProfileSettingsPage /> },
      {
        path: SettingsPaths.ACCOUNT_MANAGEMENT,
        element: <AccountSettingsPage />,
      },
      {
        path: SettingsPaths.LOGIN_METHODS,
        element: <LoginMethodsSettingsPage />,
      },

      // Autenticação
      { path: SettingsPaths.AUTHENTICATION, element: <PasswordSettingsPage /> },
      { path: SettingsPaths.SESSIONS, element: <SessionsSettingsPage /> },

      // Preferências
      {
        path: SettingsPaths.NOTIFICATIONS,
        element: <NotificationsSettingsPage />,
      },
      {
        path: SettingsPaths.FORM_BUILDER,
        element: <FormBuilderGlobalSettingsPage />,
      },

      // Suporte
      { path: SettingsPaths.HELP, element: <HelpSettingsPage /> },
      { path: SettingsPaths.LEGAL, element: <LegalSettingsPage /> },
    ],
  },
];

export default SettingsRoutes;
