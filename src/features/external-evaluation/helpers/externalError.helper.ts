import type { ExternalIdentity } from "../types/externalEvaluation.types";

export interface ExternalStateView {
  tone: "error" | "info";
  title: string;
  text: string;
}

/**
 * Estado da tela a partir do erro da API pública. O backend nunca diz se um token existiu: 404 de link é sempre
 * genérico; 409 traz a mensagem amigável do contexto (não começou / encerrado); 429 = muitas tentativas no IP.
 */
export const resolveExternalError = (error: unknown): ExternalStateView => {
  const status = (error as { status?: number } | null)?.status;
  const code = (error as { code?: string } | null)?.code;
  const message = (error as { message?: string } | null)?.message;
  if (status === 429) {
    return { tone: "error", title: "Muitas tentativas", text: "Houve tentativas demais com links inválidos. Aguarde um pouco e tente de novo." };
  }
  if (code === "EXTERNAL_LOGIN_REQUIRED" || code === "EXTERNAL_WRONG_ACCOUNT") {
    return { tone: "info", title: code === "EXTERNAL_LOGIN_REQUIRED" ? "Entre com sua conta" : "Conta diferente", text: message ?? "" };
  }
  if (code === "EXTERNAL_USE_APP") {
    return { tone: "info", title: "Continue pelo app", text: message ?? "" };
  }
  if (code === "EXTERNAL_CONTEXT_NOT_STARTED" || code === "EXTERNAL_CONTEXT_CLOSED") {
    return { tone: "info", title: code === "EXTERNAL_CONTEXT_CLOSED" ? "Avaliações encerradas" : "Ainda não começou", text: message ?? "" };
  }
  if (status === 404 && message && /liberado/.test(message)) {
    return { tone: "info", title: "Projeto indisponível", text: message };
  }
  return {
    tone: "error",
    title: "Link indisponível",
    text: "Este link de avaliação é inválido, expirou ou foi desativado. Peça um novo link à organização que convidou você.",
  };
};

/** Convite de quem tem conta, mas o login atual não serve (sem login / outra conta). `null` = pode seguir. */
export const resolveExternalIdentityState = (identity: ExternalIdentity): ExternalStateView | null => {
  if (identity.mode === "anonymous" || identity.status === "ok") return null;
  if (identity.status === "login_required") {
    return {
      tone: "info",
      title: "Entre com sua conta",
      text: `Este convite é para ${identity.maskedEmail}, que já tem conta no Santa Avalia. Entre com ela e você volta direto para cá — a avaliação fica registrada na sua conta.`,
    };
  }
  return {
    tone: "info",
    title: "Conta diferente",
    text: `Este convite é para ${identity.maskedEmail}. Saia da conta atual, entre com essa e abra este link de novo.`,
  };
};
