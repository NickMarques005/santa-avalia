export const AppPaths = {
  ROOT: "app",
  HOME: "home",
  DESKTOP: "desktop",
  EVENTS: "eventos",
  ADMIN: "admin",
  FORM_BUILDER: "form-builder",
  EVALUATIONS: "avaliacoes",
  NOTIFICATIONS: "notificacoes",
  SETTINGS: "configuracoes",
} as const;

export type AppPathKey = keyof typeof AppPaths;

/**
 * BASE_APP_PATH: sempre com leading slash ("/app")
 * CompleteAppPaths: rotas completas, por exemplo:
 *  - CompleteAppPaths.ROOT -> "/app"
 *  - CompleteAppPaths.DESKTOP -> "/app/desktop"
 *  - CompleteAppPaths.EVENTS -> "/app/eventos"
 */
export const BASE_APP_PATH = `/${AppPaths.ROOT}`;

export const CompleteAppPaths: Record<AppPathKey, string> = Object.fromEntries(
  Object.entries(AppPaths).map(([k, v]) =>
    k === "ROOT" ? [k, `/${v}`] : [k, `${BASE_APP_PATH}/${v}`]
  )
) as Record<AppPathKey, string>;

export default AppPaths;