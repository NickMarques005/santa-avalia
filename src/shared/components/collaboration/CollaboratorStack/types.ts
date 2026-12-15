import type { CollaborationActor } from "@/shared/types/collaboration/collaboration.types";

export interface CollaboratorStackProps {
  // Outros usuários ativos, já deduplicado por actor.id e sem o usuário atual
  // (ver useCollaboration.otherActiveActors).
  otherActors: CollaborationActor[];
  // O próprio usuário atual está ativo (ver useCollaboration.isSelfActive).
  isSelfActive: boolean;
  // Verbo/particípio usado no rótulo ("Ana está {verb}") — default "editando".
  // Domínios sem edição de campo (ex: Gestão, só ações/botões) devem passar
  // algo como "nesta página" pra não afirmar uma edição que não existe.
  verb?: string;
  // Tamanho dos avatares (default 24)
  size?: number;
  className?: string;
}
