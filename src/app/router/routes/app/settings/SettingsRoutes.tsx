import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Navigate, RouteObject } from "react-router-dom";
import {
  CompleteSettingsPaths,
  SettingsPaths,
} from "@/shared/constants/paths/app/settings/settingsPaths";

const SettingsRoutes: RouteObject[] = [
  {
    path: SettingsPaths.ROOT.replace("/", ""),
    lazy: lazyPage(() => import("@/features/settings/components/SettingsStructure")),
    children: [
      {
        index: true,
        element: <Navigate to={CompleteSettingsPaths.PROFILE} replace />,
      },

      // Perfil e Conta
      { path: SettingsPaths.PROFILE, lazy: lazyPage(() => import("@/features/settings/pages/ProfileSettingsPage/ProfileSettingsPage")) },
      {
        path: SettingsPaths.ACCOUNT_MANAGEMENT,
        lazy: lazyPage(() => import("@/features/settings/pages/AccountSettingsPage")),
      },
      {
        path: SettingsPaths.LOGIN_METHODS,
        lazy: lazyPage(() => import("@/features/settings/pages/LoginMethodsSettingsPage")),
      },

      // Autenticação
      { path: SettingsPaths.AUTHENTICATION, lazy: lazyPage(() => import("@/features/settings/pages/PasswordSettingsPage")) },
      { path: SettingsPaths.SESSIONS, lazy: lazyPage(() => import("@/features/settings/pages/SessionsSettingsPage")) },

      // Preferências
      {
        path: SettingsPaths.NOTIFICATIONS,
        lazy: lazyPage(() => import("@/features/settings/pages/NotificationsSettingsPage")),
      },
      {
        path: SettingsPaths.FORM_BUILDER,
        lazy: lazyPage(() => import("@/features/settings/pages/FormBuilderGlobalSettingsPage")),
      },

      // Suporte
      { path: SettingsPaths.HELP, lazy: lazyPage(() => import("@/features/settings/pages/HelpSettingsPage")) },
      { path: SettingsPaths.LEGAL, lazy: lazyPage(() => import("@/features/settings/pages/LegalSettingsPage")) },
    ],
  },
];

export default SettingsRoutes;
