import { useState } from "react";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";

export type ReactivationRequestStatus = "idle" | "pending" | "sent";

export const useReactivationRequestHandler = () => {
  const { success, error } = useRequestToast();
  const requestLoading = useLoading(false);

  const [requestStatus, setRequestStatus] =
    useState<ReactivationRequestStatus>("idle");

  /**
   * Envia uma solicitação de reativação de conta inativa.
   *
   * Regra de negócio:
   * - Contas inativas foram desativadas por um admin, portanto a solicitação
   *   de reativação deve ser analisada com atenção pelo lado do servidor.
   * - Enquanto houver uma solicitação com status "pending" (não respondida),
   *   o usuário não pode enviar outra — o controle vem do backend.
   * - O backend pode aplicar cooldown mais restritivo que o de aprovação
   *   (ex: limite de N tentativas por período), já que a desativação geralmente
   *   tem uma razão administrativa explícita.
   * - Após envio bem-sucedido, o estado local muda para "sent" para bloquear
   *   reenvios imediatos até que o backend autorize um novo.
   */
  const handleSendReactivationRequest = async (
    email: string
  ): Promise<void> => {
    if (requestStatus === "sent" || requestStatus === "pending") return;
    console.log("Email: ", email);

    requestLoading.setLoading(true);

    try {
      // TODO: substituir pelo serviço real quando o backend estiver pronto
      // const response = await reactivationService.sendRequest(email);
      await new Promise((resolve) => setTimeout(resolve, 1500)); // mock delay

      const mockSuccess = true;

      if (mockSuccess) {
        success("Solicitação de reativação enviada! Aguarde a análise.");
        setRequestStatus("sent");
      } else {
        error("Não foi possível enviar a solicitação. Tente novamente.");
      }
    } catch (err) {
      console.error("Erro ao enviar solicitação de reativação:", err);
      error("Ocorreu um erro inesperado. Tente novamente.");
    } finally {
      requestLoading.setLoading(false);
    }
  };

  const resetStatus = () => {
    setRequestStatus("idle");
  };

  return {
    requestLoading,
    requestStatus,
    handleSendReactivationRequest,
    resetStatus,
  };
};