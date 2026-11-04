export type AddableEventBlockedReason = "already_member" | "pending_invite" | "pending_request";

// Item de `GET events/me/addable` — evento em que o usuário atual pode adicionar/convidar o usuário-alvo.
export interface AddableEventItem {
  id: string;
  name: string;
  imageUrl: string | null;
  startDate: string | null;
  endDate: string | null;
  status: string;
  /** `direct` adiciona na hora; `invite` envia convite que o alvo precisa aceitar. */
  mode: "direct" | "invite";
  /** Motivo de o evento não poder ser escolhido agora; `null` = disponível. */
  blockedReason: AddableEventBlockedReason | null;
}
