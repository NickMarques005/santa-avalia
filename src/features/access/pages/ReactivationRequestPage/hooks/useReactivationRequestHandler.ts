import { useState } from "react";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import { useReactivationAccountService } from "@/features/auth/hooks/useReactivationAccountService";

export type ReactivationRequestStatus = "idle" | "pending" | "sent";

export const useReactivationRequestHandler = () => {
  const { success, error } = useRequestToast();
  const requestLoading = useLoading(false);
  const { requestReactivationToken } = useReactivationAccountService();

  const [requestStatus, setRequestStatus] =
    useState<ReactivationRequestStatus>("idle");

  /**
   * Envia o identifier (email ou username) para o backend gerar o token
   * e enviar o link de reativação por email.
   *
   * Regra de negócio:
   * - Backend responde de forma genérica independente de o usuário existir
   *   ou estar inativo — não revela informações da conta.
   * - Cooldown de 1h no backend: reenvios dentro da janela são silenciados.
   * - Estado local "sent" bloqueia reenvios imediatos na sessão atual.
   */
  const handleSendReactivationRequest = async (
    identifier: string,
  ): Promise<void> => {
    if (requestStatus === "sent" || requestStatus === "pending") return;

    requestLoading.setLoading(true);

    try {
      await requestReactivationToken(identifier);

      // Backend sempre retorna sucesso por segurança — refletimos isso na UX
      success("Se uma conta inativa for encontrada, você receberá um e-mail em breve.", "Solicitação enviada com sucesso");
      setRequestStatus("sent");
    } catch (err) {
      console.error("Erro ao solicitar reativação:", err);

      if (isDefaultRequestError(err)) {
        // TOO_MANY_REQUESTS é o único erro esperado visível ao usuário
        if (err.code === "TOO_MANY_REQUESTS") {
          error("Muitas tentativas. Aguarde antes de tentar novamente.");
          return;
        }
        error(err.message);
        return;
      }

      error("Ocorreu um erro inesperado. Tente novamente.");
    } finally {
      requestLoading.setLoading(false);
    }
  };

  const resetStatus = () => setRequestStatus("idle");

  return {
    requestLoading,
    requestStatus,
    handleSendReactivationRequest,
    resetStatus,
  };
};