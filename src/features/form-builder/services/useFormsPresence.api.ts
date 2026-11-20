import { useEffect, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type {
  FormPresenceActor,
  FormPresenceUpdatePayload,
} from "@/features/form-builder/types/form-presence.types";

type PresenceMap = Record<string, FormPresenceActor[]>;
const EMPTY: PresenceMap = {};

/**
 * Quem está editando cada form agora: carga em lote (GET /forms/presence) + socket (`form:presence`) que
 * atualiza só o cache. O servidor só devolve/assina os forms que o usuário pode ver.
 */
export function useFormsPresence(formIds: (string | null | undefined)[]): PresenceMap {
  const queryClient = useQueryClient();
  const { socket } = useSocket();

  const ids = useMemo(
    // Máx. 100 por assinatura (limite do servidor); os primeiros da lista são os que estão na tela.
    () => [...new Set(formIds.filter((id): id is string => !!id))].slice(0, 100).sort(),
    // Só a lista de ids importa, não a identidade do array.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [formIds.join(",")],
  );
  const idsKey = ids.join(",");
  const queryKey = useMemo(() => ["form-presence", idsKey], [idsKey]);

  useEffect(() => {
    if (!socket || ids.length === 0) return;

    const subscribe = () => socket.emit("form:presence:subscribe", { formIds: ids });
    const handleUpdate = ({ formId, actors }: FormPresenceUpdatePayload) => {
      if (!ids.includes(formId)) return;
      queryClient.setQueryData<Response<PresenceMap>>(queryKey, (old) =>
        old ? { ...old, data: { ...old.data, [formId]: actors } } : old,
      );
    };
    // Reconexão perde as rooms: assina de novo e recarrega o snapshot.
    const handleReconnect = () => {
      subscribe();
      queryClient.invalidateQueries({ queryKey });
    };

    subscribe();
    socket.on("form:presence", handleUpdate);
    socket.on("connect", handleReconnect);
    return () => {
      socket.emit("form:presence:unsubscribe", { formIds: ids });
      socket.off("form:presence", handleUpdate);
      socket.off("connect", handleReconnect);
    };
    // `ids` muda junto com `idsKey`/`queryKey`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [socket, queryClient, queryKey]);

  const query = useRequestQuery<Response<PresenceMap>>(
    queryKey,
    {
      endpoint: MY_FORM_ENDPOINTS.GET_FORMS_PRESENCE,
      method: "GET",
      queryParams: { ids: idsKey },
    },
    { enabled: ids.length > 0, staleTime: Infinity, refetchOnWindowFocus: false },
  );

  return query.data?.data ?? EMPTY;
}

export default useFormsPresence;
