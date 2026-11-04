import type { EventCollaborationSettings } from "@/features/events/types/event.settings.types";

export type PresenceSurface = keyof NonNullable<EventCollaborationSettings["presence"]>;

// Ausente (evento antigo ou chave legada) = ligado: o padrão da presença é ligado nas três superfícies.
export const isPresenceEnabled = (
  settings: { collaboration?: EventCollaborationSettings } | null | undefined,
  surface: PresenceSurface,
) => settings?.collaboration?.presence?.[surface] !== false;
