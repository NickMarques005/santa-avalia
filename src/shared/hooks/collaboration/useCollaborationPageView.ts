import { useEffect } from "react";
import { useCollaboration } from "./useCollaboration";
import type { CollaborationActor } from "@/shared/types/collaboration/collaboration.types";

const PAGE_VIEW_TARGET_TYPE = "page-view";
const PAGE_VIEW_OBJECT_ID = "page";

/**
 * Presença de página (nível 1, RDN de Colaboração §3.4 — "quem está vendo
 * esta aba agora"). Não existe um contrato `DomainPresenceEntry` próprio no
 * backend ainda (Fase 1 não implementou nível 1, só Object/Field — ver
 * progress/PROGRESS.md §14): isso reaproveita o mecanismo de object/field
 * presence já existente tratando a própria página como um "objeto" fixo
 * (`objectId: "page"`, nunca colide com um id real de entidade), anunciado
 * ao montar e encerrado ao desmontar. TTL de desconexão (nativo do
 * Socket.io) cobre fechar aba/perda de rede, mesma garantia que os outros
 * usos de announceStart/Stop já têm.
 *
 * Domínios que também têm object/field presence (ex: "members") podem usar
 * este hook JUNTO com useCollaboration no mesmo domínio — os entries se
 * mesclam naturalmente em otherActiveActors (dedupe por actor.id já cobre
 * isso), então "ativo" passa a significar "está vendo esta página OU
 * editando algo nela".
 */
export function useCollaborationPageView(
  eventId: string | null,
  domain: string,
): { otherActiveActors: CollaborationActor[]; isSelfActive: boolean } {
  const { otherActiveActors, isSelfActive, announceStart, announceStop } = useCollaboration<
    string,
    string
  >(eventId, domain);

  useEffect(() => {
    if (!eventId) return;
    announceStart(PAGE_VIEW_TARGET_TYPE, PAGE_VIEW_OBJECT_ID);
    return () => announceStop(PAGE_VIEW_OBJECT_ID);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventId]);

  return { otherActiveActors, isSelfActive };
}
