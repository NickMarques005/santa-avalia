import { MyEventItem } from "@/features/events/types/event.item.types";

// Shape mínimo pra pickers de evento (ex: AddTemplateToEventsFloatingPanel) —
// deliberadamente diferente da convenção do resto do domínio de eventos
// (que usa imageUrl, não avatarUrl, e não tem campo de descrição curta).
export interface EventCompactItem {
  id: string;
  name: string;
  avatarUrl?: string;
  description?: string;
}

// MyEventItem não tem nenhum campo equivalente a "descrição curta" hoje —
// deixa undefined em vez de inventar um valor. Se o picker ficar vazio
// demais na prática, é candidato a um campo novo no backend, não pra
// sintetizar algo aqui.
export function mapMyEventItemToCompact(event: MyEventItem): EventCompactItem {
  return {
    id: event.id,
    name: event.name,
    avatarUrl: event.imageUrl ?? undefined,
  };
}
