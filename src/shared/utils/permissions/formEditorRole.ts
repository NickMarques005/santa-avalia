import type { AppRoles, UserRole } from "@/shared/types/auth/userRole.types";

// Cargos que mexem em formulários (Biblioteca e Form Builder) — mesma regra do back (`FORM_EDITOR_ROLES`).
// O Avaliador só lê o formulário do evento, mesmo com "gerenciar recursos" no evento.
export const FORM_EDITOR_ROLES: AppRoles[] = ["administrador", "gerente"];

export const isFormEditorRole = (role: UserRole | undefined): boolean => !!role && FORM_EDITOR_ROLES.includes(role);
