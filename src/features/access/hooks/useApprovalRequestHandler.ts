import { useState } from "react";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { ApprovalRequestStatus } from "@/shared/types/features/request/request.types";

export const useApprovalRequestHandler = () => {
  const { success, error } = useRequestToast();
  const requestLoading = useLoading(false);

  const [requestStatus, setRequestStatus] =
    useState<ApprovalRequestStatus>("idle");

  /**
   * Envia uma solicitação de ativação de conta.
   *
   * Regra de negócio:
   * - Enquanto houver uma solicitação com status "pending" (não respondida),
   *   o usuário não pode enviar outra — o controle deve vir do backend.
   * - Após envio bem-sucedido, o estado local muda para "sent" / "pending"
   *   para bloquear reenvios imediatos.
   * - O backend é quem decide se um reenvio é permitido (ex: cooldown de 24h
   *   após rejeição, ou bloqueio enquanto a solicitação estiver em aberto).
   */
  const handleSendApprovalRequest = async (email: string): Promise<void> => {
    if (requestStatus === "sent" || requestStatus === "pending") return;
    console.log("Email a ser solicitado: ", email);

    requestLoading.setLoading(true);

    try {
      // TODO: substituir pelo serviço real quando o backend estiver pronto
      // const response = await approvalService.sendRequest(email);
      await new Promise((resolve) => setTimeout(resolve, 1500)); // mock delay

      // Simula resposta de sucesso
      const mockSuccess = true;

      if (mockSuccess) {
        success("Solicitação enviada com sucesso! Aguarde a aprovação.");
        setRequestStatus("sent");
      } else {
        error("Não foi possível enviar a solicitação. Tente novamente.");
      }
    } catch (err) {
      console.error("Erro ao enviar solicitação de aprovação:", err);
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
    handleSendApprovalRequest,
    resetStatus,
  };
};