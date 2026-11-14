import type { EventStatus } from "@/features/events/types/event.structure.types";
import type { FormStatus } from "@/features/form/types/form.types";

/** Espelha `SearchResult` do back (`GET /search`). */
export interface GlobalSearchResult {
  events: { id: string; name: string; imageUrl: string | null; status: EventStatus | null }[];
  projects: { id: string; name: string; avatarUrl: string | null; eventId: string; eventName: string | null }[];
  /** `canEdit` = mesma régua do form-builder; quem não edita vai para o detalhe em Recursos do evento. */
  forms: { id: string; title: string; status: FormStatus | null; eventId: string | null; canEdit: boolean }[];
  reports: { id: string; title: string; format: string | null }[];
  /** Buscadas pelo projeto. `isMine` = o usuário é o avaliador; senão, ele gerencia o evento. */
  evaluations: { id: string; projectName: string; eventName: string | null; isMine: boolean }[];
}
