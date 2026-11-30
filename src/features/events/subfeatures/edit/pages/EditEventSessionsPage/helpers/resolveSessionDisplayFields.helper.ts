import type { EventPeriod } from "@/shared/types/common/period/period.types";
import type { EventSession } from "@/features/events/subfeatures/edit/types/session/event-session.types";

export interface ResolvedSessionFields {
  title: string;
  description?: string;
  location?: string;
  isVirtual?: boolean;
  titleInherited: boolean;
  descriptionInherited: boolean;
  locationInherited: boolean;
  isVirtualInherited: boolean;
}

// Resolve os campos de exibição de uma sessão aplicando a regra de herança
// do RDN: override na própria EventSession, senão slot.meta, senão (só pra
// location) o defaultLocation do período inteiro (ver
// progress/RDN-3I-sessions-live-collab-dnd.md §8). `title` nunca é
// undefined — cai pra string vazia quando não há override nem meta, pra
// quem renderiza decidir o fallback textual ("Sessão sem nome").
export function resolveSessionDisplayFields(
  session: EventSession,
  period?: EventPeriod | null,
): ResolvedSessionFields {
  const slot = period?.slots.find((s) => s.id === session.slotId);
  const meta = slot?.meta;

  const ownTitle = session.title?.trim();
  const ownDescription = session.description?.trim();
  const ownLocation = session.location?.trim();

  return {
    title: ownTitle || meta?.title?.trim() || "",
    description: ownDescription || meta?.description?.trim() || undefined,
    location:
      ownLocation || meta?.location?.trim() || period?.meta?.defaultLocation?.trim() || undefined,
    isVirtual: session.isVirtual ?? meta?.isVirtual ?? undefined,
    titleInherited: !ownTitle,
    descriptionInherited: !ownDescription,
    locationInherited: !ownLocation,
    isVirtualInherited: session.isVirtual == null,
  };
}

export default resolveSessionDisplayFields;
