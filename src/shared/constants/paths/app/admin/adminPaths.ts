import AppPaths, { BASE_APP_PATH } from "../appPaths";

const ROOT = AppPaths.ADMIN;

export const AdminPaths = {
  ROOT: ROOT,
  DASHBOARD: "painel",
  MANAGE_USERS: "gerenciar-usuarios",
  MANAGE_EVENTS: "gerenciar-eventos",
  EVALUATION_REPORTS: "relatorios-avaliacoes",
  ACTIVITY_LOGS: "logs-atividades",
  SYSTEM_LOGS: "sistema"
} as const;

export const AdminManageUserPaths = {
  ROOT: AdminPaths.MANAGE_USERS,
  BIN: "lixeira",
  INVITATIONS: "solicitacoes",
  INVITATION_DETAILS: "solicitacoes/:invitationId",
} as const;

export const AdminManageEventPaths = {
  ROOT: AdminPaths.MANAGE_EVENTS,
} as const;

type AdminPathsKey = keyof typeof AdminPaths;
export const CompleteAdminPaths: Record<AdminPathsKey, string> = Object.fromEntries(
  Object.entries(AdminPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, `${BASE_APP_PATH}/${ROOT}`];
    return [key, `${BASE_APP_PATH}/${ROOT}/${value}`];
  })
) as Record<AdminPathsKey, string>;

type ManageUserSubKey = keyof typeof AdminManageUserPaths;
const baseManageUsers = `${BASE_APP_PATH}/${ROOT}/${AdminPaths.MANAGE_USERS}`;
export const CompleteAdminManageUserPaths: Record<ManageUserSubKey, string> = Object.fromEntries(
  Object.entries(AdminManageUserPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, baseManageUsers];
    return [key, `${baseManageUsers}/${value}`];
  })
) as Record<ManageUserSubKey, string>;

export const buildInvitationDetailPath = (invitationId: string): string =>
  `${baseManageUsers}/${AdminManageUserPaths.INVITATIONS}/${invitationId}`;

type ManageEventSubKey = keyof typeof AdminManageEventPaths;
const baseManageEvents = `${BASE_APP_PATH}/${ROOT}/${AdminPaths.MANAGE_EVENTS}`;
export const CompleteAdminManageEventPaths: Record<ManageEventSubKey, string> = Object.fromEntries(
  Object.entries(AdminManageEventPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, baseManageEvents];
    return [key, `${baseManageEvents}/${value}`];
  })
) as Record<ManageEventSubKey, string>;