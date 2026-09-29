import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import type { ReportSocketUpdatePayload } from "@/app/contexts/global/app/realtime/SocketContext/types";
import type { Response } from "@/shared/types/api/response.types";
import type { ReportStatusResponse } from "@/features/reports/services/useGetReportStatus.api";

// Assina a room report:{reportId} (progress/RDN-reports-backend-requests.md
// §7). Diferente do EditEventSocketProvider (um provider fixo por rota, uma
// room por vez), aqui é um hook chamável por qualquer card/linha que esteja
// exibindo um relatório em "requested"/"generating" — várias instâncias
// podem observar reportIds diferentes ao mesmo tempo, cada uma com sua
// própria assinatura/cleanup. Mesma idempotência por updatedAt e
// re-inscrição em "connect" do padrão de EditEventSocketProvider.
export function useReportSocketStatus(reportId: string | null | undefined) {
  const { socket } = useSocket();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!socket || !reportId) return;

    const subscribe = () => socket.emit("subscribeReport", reportId);
    subscribe();
    socket.on("connect", subscribe);

    const handleUpdate = (payload: ReportSocketUpdatePayload) => {
      if (payload.reportId !== reportId) return;

      const cached = queryClient.getQueryData<Response<ReportStatusResponse>>([
        "reports",
        "status",
        reportId,
      ]);
      const cachedUpdatedAt = cached?.data?.updatedAt;
      // idempotência — descarta updates atrasados/duplicados
      if (cachedUpdatedAt && payload.updatedAt <= cachedUpdatedAt) return;

      // ReportStatusResponse é o ReportItem completo (progress/PROGRESS.md
      // §25) — o payload do socket só traz status/errorMessage/updatedAt.
      // Sem cache prévio não dá pra fabricar um ReportItem válido (faltam
      // id/title/type/format), então só faz merge em cima do que já foi
      // buscado via useGetReportStatus; sem isso, ignora — a query eventual
      // resolve quando montar.
      if (!cached?.data) return;

      queryClient.setQueryData<Response<ReportStatusResponse>>(
        ["reports", "status", reportId],
        (old) =>
          old?.data
            ? {
                ...old,
                data: {
                  ...old.data,
                  status: payload.status,
                  errorMessage: payload.errorMessage,
                  updatedAt: payload.updatedAt,
                },
              }
            : old,
      );

      if (["ready", "persisted", "expired", "failed"].includes(payload.status)) {
        queryClient.invalidateQueries({ queryKey: ["reports", "list"] });
      }
    };

    socket.on("report:update", handleUpdate);

    return () => {
      socket.off("connect", subscribe);
      socket.off("report:update", handleUpdate);
      socket.emit("unsubscribeReport", reportId);
    };
  }, [socket, reportId, queryClient]);
}

export default useReportSocketStatus;
