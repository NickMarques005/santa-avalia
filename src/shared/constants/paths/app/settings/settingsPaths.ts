import AppPaths, { BASE_APP_PATH } from "../appPaths";

const ROOT = AppPaths.SETTINGS ?? "configuracoes";

export const SettingsPaths = {
  ROOT,
  PROFILE: "perfil",
  ACCOUNT_MANAGEMENT: "conta",
  LOGIN_METHODS: "metodos-de-login",
  SECURITY: "seguranca",
  AUTHENTICATION: "senha",
  SESSIONS: "sessoes",
  NOTIFICATIONS: "notificacoes",
  FORM_BUILDER: "form-builder",
  MONITORING: "monitoramento",
  THEME: "tema",
  HELP: "ajuda",
  LEGAL: "termos",
} as const;

type SettingsPathKey = keyof typeof SettingsPaths;

/**
 * CompleteSettingsPaths: caminhos completos (com leading slash),
 */
export const CompleteSettingsPaths: Record<SettingsPathKey, string> = Object.fromEntries(
  Object.entries(SettingsPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, `${BASE_APP_PATH}/${ROOT}`];
    return [key, `${BASE_APP_PATH}/${ROOT}/${value}`];
  })
) as Record<SettingsPathKey, string>;

export default {
  SettingsPaths,
  CompleteSettingsPaths,
};
