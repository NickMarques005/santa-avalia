export const APP_ROLE_KEYS = ["administrador", "avaliador", "gerente"] as const;

export type AppRoles = typeof APP_ROLE_KEYS[number];
export type UserRole = AppRoles | null;

export const ROLE_LABELS: Record<AppRoles, string> = {
  administrador: "Administrador",
  avaliador: "Avaliador",
  gerente: "Gerente",
};

export const ROLE_LABELS_SHORT: Record<AppRoles, string> = {
    administrador: "Admin",
    gerente:       "Gerente",
    avaliador:     "Avaliador",
};

export type UserRoleVariant = "default" | "admin";