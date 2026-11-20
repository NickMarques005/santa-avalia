/** Quem está com um form aberto no builder agora (espelha `FormPresenceActor` do backend). */
export interface FormPresenceActor {
  id: string;
  name: string;
  avatar?: string | null;
}

/** Socket `form:presence`: snapshot completo dos editores de um form (vazio = ninguém). */
export interface FormPresenceUpdatePayload {
  formId: string;
  actors: FormPresenceActor[];
}

/** GET /forms/presence/editing-now — form que o usuário editou com OUTRAS pessoas editando agora. */
export interface FormEditingNowItem {
  formId: string;
  title: string;
  type: "single" | "event" | "presentation";
  eventId?: string | null;
  actors: FormPresenceActor[];
}
