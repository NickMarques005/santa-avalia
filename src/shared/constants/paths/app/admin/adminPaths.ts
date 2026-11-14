import AppPaths, { BASE_APP_PATH } from "../appPaths";

const ROOT = AppPaths.ADMIN;

export const AdminPaths = {
  ROOT: ROOT,
  DASHBOARD: "painel",
  MANAGE_USERS: "gerenciar-usuarios",
  MANAGE_EVENTS: "gerenciar-eventos",
  MANAGE_REPORTS: "gerenciar-relatorios",
  SYSTEM: "sistema",
  FILES: "arquivos",
} as const;

export const AdminManageUserPaths = {
  ROOT: AdminPaths.MANAGE_USERS,
  BIN: "lixeira",
  REQUESTS: "solicitacoes",
  REQUEST_DETAILS: "solicitacoes/:requestId",
} as const;

export const AdminManageEventPaths = {
  ROOT: AdminPaths.MANAGE_EVENTS,
  BIN: "lixeira",
} as const;

export const AdminManageReportPaths = {
  ROOT: AdminPaths.MANAGE_REPORTS,
  BIN: "lixeira",
} as const;

type AdminPathsKey = keyof typeof AdminPaths;
export const CompleteAdminPaths: Record<AdminPathsKey, string> = Object.fromEntries(
  Object.entries(AdminPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, `${BASE_APP_PATH}/${ROOT}`];
    return [key, `${BASE_APP_PATH}/${ROOT}/${value}`];
  })
) as Record<AdminPathsKey, string>;

// Cada aba de Sistema e Arquivos é uma sub-rota; a raiz da página redireciona para a primeira.
export const AdminSystemPaths = {
  HEALTH: "saude",
  LOGS: "logs",
} as const;

export const AdminFilesPaths = {
  OVERVIEW: "visao-geral",
  BROWSE: "navegar",
  ORPHANS: "sem-uso",
} as const;

export const ADMIN_SYSTEM_LOGS_PATH = `${CompleteAdminPaths.SYSTEM}/${AdminSystemPaths.LOGS}`;

type ManageUserSubKey = keyof typeof AdminManageUserPaths;
const baseManageUsers = `${BASE_APP_PATH}/${ROOT}/${AdminPaths.MANAGE_USERS}`;
export const CompleteAdminManageUserPaths: Record<ManageUserSubKey, string> = Object.fromEntries(
  Object.entries(AdminManageUserPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, baseManageUsers];
    return [key, `${baseManageUsers}/${value}`];
  })
) as Record<ManageUserSubKey, string>;

export const buildRequestDetailPath = (requestId: string): string =>
  `${baseManageUsers}/${AdminManageUserPaths.REQUESTS}/${requestId}`;

type ManageEventSubKey = keyof typeof AdminManageEventPaths;
const baseManageEvents = `${BASE_APP_PATH}/${ROOT}/${AdminPaths.MANAGE_EVENTS}`;
export const CompleteAdminManageEventPaths: Record<ManageEventSubKey, string> = Object.fromEntries(
  Object.entries(AdminManageEventPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, baseManageEvents];
    return [key, `${baseManageEvents}/${value}`];
  })
) as Record<ManageEventSubKey, string>;

type ManageReportSubKey = keyof typeof AdminManageReportPaths;
const baseManageReports = `${BASE_APP_PATH}/${ROOT}/${AdminPaths.MANAGE_REPORTS}`;
export const CompleteAdminManageReportPaths: Record<ManageReportSubKey, string> = Object.fromEntries(
  Object.entries(AdminManageReportPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, baseManageReports];
    return [key, `${baseManageReports}/${value}`];
  })
) as Record<ManageReportSubKey, string>;

