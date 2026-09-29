import type { EventCompactMember } from "@/features/events/types/event.view.types";

// Sinal efêmero (não persistido) de "quem está mexendo em quê agora", genérico
// por domínio (`sessions`, `resources`, `members`, `settings`...) — núcleo
// reutilizável por qualquer superfície de colaboração do desenvolvimento de
// evento. Não confundir com EventPresenceUpdatePayload (quem está online no
// evento inteiro, sem noção de objeto/campo).
export type CollaborationActor = EventCompactMember;

export interface CollaborationEntry<
  TTargetType extends string,
  TField extends string = string,
> {
  actor: CollaborationActor;
  targetType: TTargetType;
  objectId: string;
  field?: TField;
}

// Payloads de wire — domain-agnostic, usados só pelo transporte (ver
// SocketContext/types.ts e useCollaboration).
export interface CollabAnnouncePayload {
  eventId: string;
  domain: string;
  targetType: string;
  objectId: string;
  field?: string;
}

export interface CollabStopPayload {
  eventId: string;
  domain: string;
  objectId: string;
}

export interface CollabPresencePayload {
  eventId: string;
  domain: string;
  entries: CollaborationEntry<string, string>[];
}
