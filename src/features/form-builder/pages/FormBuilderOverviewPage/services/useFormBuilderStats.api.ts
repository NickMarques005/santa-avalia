import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import type { FormBuilderStatsUpdatePayload } from "@/app/contexts/global/app/realtime/SocketContext/types";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { FormBuilderBannerStats } from "@/features/form-builder/pages/FormBuilderOverviewPage/types/form-builder-overview.types";

const QUERY_KEY = ["forms", "builder-stats"];

// GET forms/builder-stats — banner do Form Builder overview. buildingNowCount
// vem de presença de socket no servidor (form:join/form:leave, disparado por
// CurrentFormStructure sempre que o dono abre/fecha o Builder de um form) e
// é mantido atualizado em tempo real aqui: o socket rebroadcasta
// "form-builder:stats:update" a cada mudança, e a gente aplica direto no
// cache da query em vez de esperar o refetch por staleTime. Os outros 2
// campos são contagens simples, sempre globais.
//
// `useRequestQuery` devolve o envelope cru da API (`{success, message,
// data}`) — NÃO o objeto de stats direto (mesmo padrão de
// useGetUserManagementStats/Response<T>). Sem desembrulhar `.data` aqui, todo
// campo lido pelos consumidores (`statsQuery.data?.buildingNowCount`) vinha
// `undefined` e caía nos fallbacks `?? 0`: os cards ficavam sempre zerados
// mesmo com o backend calculando os números certos.
export function useFormBuilderStats() {
  const queryClient = useQueryClient();
  const { socket } = useSocket();

  useEffect(() => {
    if (!socket) return;

    const handleStatsUpdate = (payload: FormBuilderStatsUpdatePayload) => {
      queryClient.setQueryData<Response<FormBuilderBannerStats>>(QUERY_KEY, (old) =>
        old?.data
          ? { ...old, data: { ...old.data, buildingNowCount: payload.buildingNowCount } }
          : old,
      );
    };

    socket.on("form-builder:stats:update", handleStatsUpdate);
    return () => {
      socket.off("form-builder:stats:update", handleStatsUpdate);
    };
  }, [socket, queryClient]);

  const query = useRequestQuery<Response<FormBuilderBannerStats>>(
    QUERY_KEY,
    {
      endpoint: MY_FORM_ENDPOINTS.GET_BUILDER_STATS,
      method: "GET",
    },
    { staleTime: 1000 * 60 * 2 },
  );

  return { ...query, data: query.data?.data };
}

export default useFormBuilderStats;
