import { useEffect } from "react";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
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

  const { socket } = useSocket();

  // Reanuncia quando o socket fica pronto, reconecta (o servidor limpa a presença na desconexão) ou a
  // colaboração é ligada — announceStart muda junto com socket/enabled. O anúncio vai um tick depois
  // para sair após o subscribeEvent do provider do evento (effects do pai rodam depois dos do filho);
  // o servidor só aceita anúncios de quem já entrou na room.
  useEffect(() => {
    if (!eventId) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const announce = () => {
      clearTimeout(timer);
      timer = setTimeout(() => announceStart(PAGE_VIEW_TARGET_TYPE, PAGE_VIEW_OBJECT_ID), 0);
    };
    announce();
    socket?.on("connect", announce);
    return () => {
      clearTimeout(timer);
      socket?.off("connect", announce);
      announceStop(PAGE_VIEW_OBJECT_ID);
    };
  }, [eventId, socket, announceStart, announceStop]);

  return { otherActiveActors, isSelfActive };
}
