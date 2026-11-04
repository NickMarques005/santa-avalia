import { useCallback, useEffect, useMemo, useState } from "react";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useCollaborationEnabled } from "./CollaborationEnabledContext";
import type {
  CollabPresencePayload,
  CollaborationActor,
  CollaborationEntry,
} from "@/shared/types/collaboration/collaboration.types";

/**
 * Ponto único de leitura/escrita de colaboração para um domínio do
 * desenvolvimento de evento (Sessões, Recursos, Membros, Settings...). Cada
 * superfície chama isso uma vez, tipado com seu próprio TargetType/Field, e
 * usa o retorno pra plugar ObjectPresenceBadge/RemoteEditIndicator onde fizer
 * sentido — sem reimplementar transporte/dedupe em cada domínio.
 *
 * `entriesByObject` nunca inclui a própria entry do usuário atual (o backend
 * faz broadcast pra room inteira, então sem esse filtro o autor veria seu
 * próprio indicador no objeto que ele mesmo está editando). `otherActiveActors`
 * segue a mesma regra; `isSelfActive` cobre o caso do próprio usuário pra quem
 * consome (ex: presença de página, que deve contar o autor também).
 */
export function useCollaboration<
  TTargetType extends string,
  TField extends string = string,
>(
  eventId: string | null,
  domain: string,
): {
  entriesByObject: Map<string, CollaborationEntry<TTargetType, TField>[]>;
  // Outros usuários (exclui o autor) com pelo menos 1 entry ativa no domínio
  // agora, deduplicado por actor.id, sem noção de qual objeto/campo — usado
  // pra presença de página (ex: "Você e mais 3 estão editando" na toolbar),
  // não pelo badge de objeto (que usa entriesByObject).
  otherActiveActors: CollaborationActor[];
  // O próprio usuário atual tem pelo menos 1 entry ativa no domínio agora.
  isSelfActive: boolean;
  announceStart: (targetType: TTargetType, objectId: string, field?: TField) => void;
  announceStop: (objectId: string) => void;
} {
  const { socket } = useSocket();
  const { user } = useUser();
  const enabled = useCollaborationEnabled();
  const [entries, setEntries] = useState<CollaborationEntry<TTargetType, TField>[]>([]);

  useEffect(() => {
    // Desligada (configuração do evento): não escuta e zera o que já estava na tela.
    setEntries([]);
    if (!socket || !eventId || !enabled) return;

    const handlePresence = (payload: CollabPresencePayload) => {
      if (payload.eventId !== eventId || payload.domain !== domain) return;
      setEntries(payload.entries as CollaborationEntry<TTargetType, TField>[]);
    };
    socket.on("collab:presence", handlePresence);

    return () => {
      socket.off("collab:presence", handlePresence);
    };
  }, [socket, eventId, domain, enabled]);

  const entriesByObject = useMemo(() => {
    const map = new Map<string, CollaborationEntry<TTargetType, TField>[]>();
    for (const entry of entries) {
      if (entry.actor.id === user?.id) continue;
      const list = map.get(entry.objectId) ?? [];
      list.push(entry);
      map.set(entry.objectId, list);
    }
    return map;
  }, [entries, user?.id]);

  const otherActiveActors = useMemo(() => {
    const seen = new Map<string, CollaborationActor>();
    for (const entry of entries) {
      if (entry.actor.id === user?.id) continue;
      if (!seen.has(entry.actor.id)) seen.set(entry.actor.id, entry.actor);
    }
    return Array.from(seen.values());
  }, [entries, user?.id]);

  const isSelfActive = useMemo(
    () => entries.some((entry) => entry.actor.id === user?.id),
    [entries, user?.id],
  );

  const announceStart = useCallback(
    (targetType: TTargetType, objectId: string, field?: TField) => {
      if (!socket || !eventId || !enabled) return;
      socket.emit("collab:announce", { eventId, domain, targetType, objectId, field });
    },
    [socket, eventId, domain, enabled],
  );

  const announceStop = useCallback(
    (objectId: string) => {
      if (!socket || !eventId) return;
      socket.emit("collab:stop", { eventId, domain, objectId });
    },
    [socket, eventId, domain],
  );

  return { entriesByObject, otherActiveActors, isSelfActive, announceStart, announceStop };
}
