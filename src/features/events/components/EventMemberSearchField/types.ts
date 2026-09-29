import type { EventMember } from "@/features/events/types/event.types";
import type {
  EventPermissionKey,
  EventRolePermissionsMap,
} from "@/features/events/types/event.permissions.types";

export interface EventMemberSearchFieldProps {
  eventId: string | null;
  onSelect: (member: EventMember) => void;
  excludedIds?: Set<string>;
  disabled?: boolean;
  placeholder?: string;
  resultsLimit?: number;
  // Quando informado, só membros cujo papel tem essa permissão efetiva no
  // evento (considerando overrides em eventRoleOverrides) aparecem como
  // resultado — ex: "canGrade" no fluxo de designar avaliadores, pra não
  // deixar adicionar quem não tem permissão de avaliar (RDN de permissões).
  requiredPermission?: EventPermissionKey;
  eventRoleOverrides?: EventRolePermissionsMap | null;
}
