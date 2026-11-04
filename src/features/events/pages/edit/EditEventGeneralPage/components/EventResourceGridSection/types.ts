import type { EventGeneralResources } from "@/features/events/types/event.general.types";

export interface EventResourceGridSectionProps {
  eventId: string;
  // Sem `resources` (carregando ou erro) os cards mostram "—" e escondem a variação
  resources?: EventGeneralResources;
}
