import type { UseEventManagementPermissionsResult } from "@/features/events/hooks/useEventManagementPermissions";

// Qualquer campo de UseEventManagementPermissionsResult é um booleano
// utilizável como condição de gate (permissões propriamente ditas como
// canEditEvent/canManageMembers, mas também isOrganizer/hasAnyManagementAccess).
export type EventManagementPermissionKey = keyof UseEventManagementPermissionsResult;

export interface EventPermissionGateProps {
  children: React.ReactNode;
  // Todas as chaves precisam ser true (AND). Aceita uma única chave ou uma
  // lista.
  require?: EventManagementPermissionKey | EventManagementPermissionKey[];
  // Pelo menos uma das chaves precisa ser true (OR). Combinável com
  // `require` — nesse caso as duas condições precisam passar.
  anyOf?: EventManagementPermissionKey[];
  // Renderizado no lugar de `children` quando a checagem falha. Default:
  // nada (oculta silenciosamente).
  fallback?: React.ReactNode;
}
