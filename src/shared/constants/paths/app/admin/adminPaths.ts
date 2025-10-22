import { BASE_APP_PATH } from "../appPaths";

const ROOT = "admin";

export const AdminPaths = {
  ROOT,
  DASHBOARD: "painel",
  MANAGE_USERS: "gerenciar-usuarios",
  MANAGE_EVENTS: "gerenciar-eventos",
  EVALUATION_REPORTS: "relatorios-avaliacoes",
  ACTIVITY_LOGS: "logs-atividades",
} as const;

type AdminPathsKey = keyof typeof AdminPaths;

/**
 * Monta os paths completos
 */
export const CompleteAdminPaths: Record<AdminPathsKey, string> = Object.fromEntries(
  Object.entries(AdminPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, `${BASE_APP_PATH}${ROOT}`]; // "/app/admin"
    return [key, `${BASE_APP_PATH}/${ROOT}/${value}`];
  })
) as Record<AdminPathsKey, string>;