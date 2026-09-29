import { GeneralTemplateBase } from "@/features/templates/types/template-base.types";

export type TemplatePermissionSubject = Pick<
  GeneralTemplateBase,
  "ownerId" | "visibility" | "isEditableByOthers"
>;

// Espelha exatamente a regra do backend (assertTemplatePermission,
// src/domains/templates/shared/templatePermission.helper.ts) — como
// booleans em vez de throw, pra gating de UI (mostrar/esconder/desabilitar
// botões). Não substitui a checagem do backend, só evita mostrar uma ação
// que ia falhar de qualquer forma.
function isOwner(template: TemplatePermissionSubject, userId?: string | null): boolean {
  return !!userId && !!template.ownerId && userId === template.ownerId;
}

// view: personal só pro dono; shared/global pra todo mundo. Na prática a
// listagem já vem filtrada pelo backend (ver ownership/visibility na query),
// isso aqui é só documentação/uso defensivo se algum dia vier um template
// avulso de outra fonte.
export function canViewTemplate(
  template: TemplatePermissionSubject,
  userId: string | null | undefined,
  isAdmin: boolean,
): boolean {
  if (isAdmin) return true;
  return template.visibility !== "personal" || isOwner(template, userId);
}

// edit: dono OU isEditableByOthers=true (não é "shared = todo mundo edita" —
// esse flag é um opt-in à parte, default false).
export function canEditTemplate(
  template: TemplatePermissionSubject,
  userId: string | null | undefined,
  isAdmin: boolean,
): boolean {
  if (isAdmin) return true;
  return isOwner(template, userId) || !!template.isEditableByOthers;
}

// archive/delete/promote-to-shared: dono ou admin, sempre — isEditableByOthers
// não dá esse poder.
export function canArchiveOrDeleteTemplate(
  template: TemplatePermissionSubject,
  userId: string | null | undefined,
  isAdmin: boolean,
): boolean {
  return isAdmin || isOwner(template, userId);
}

export function canPromoteToShared(
  template: TemplatePermissionSubject,
  userId: string | null | undefined,
  isAdmin: boolean,
): boolean {
  if (template.visibility !== "personal") return false;
  return isAdmin || isOwner(template, userId);
}

// promover a global é admin-only, incondicional — nem o dono pode.
export function canPromoteToGlobal(
  template: TemplatePermissionSubject,
  isAdmin: boolean,
): boolean {
  return isAdmin && template.visibility !== "global";
}
