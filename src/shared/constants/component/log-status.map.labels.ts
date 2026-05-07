
import {
  LogContext,
  LogLevel,
  SystemAction,
} from "@/shared/types/features/logs/log.types";

export interface LogLevelConfig {
  label: string;
  color: string;
  bg: string;
  border: string;
}

export const LOG_LEVEL_CONFIG: Record<LogLevel, LogLevelConfig> = {
  info: {
    label: "Info",
    color: "#2563eb",
    bg: "#eff6ff",
    border: "#bfdbfe",
  },
  warn: {
    label: "Aviso",
    color: "#d97706",
    bg: "#fffbeb",
    border: "#fde68a",
  },
  error: {
    label: "Erro",
    color: "#dc2626",
    bg: "#fef2f2",
    border: "#fecaca",
  },
  debug: {
    label: "Debug",
    color: "#6b7280",
    bg: "#f9fafb",
    border: "#e5e7eb",
  },
} as const;

export const LOG_CONTEXT_LABELS: Record<LogContext, string> = {
  form: "Formulário",
  evaluation: "Avaliação",
  event: "Evento",
  solicitation: "Solicitação",
  user: "Usuário",
  authentication: "Autenticação",
  notification: "Notificação",
};

export const LOG_ACTION_LABELS: Record<SystemAction, string> = {
  create_form: "Formulário criado",
  update_form: "Formulário atualizado",
  publish_form: "Formulário publicado",
  archive_form: "Formulário arquivado",
  delete_form: "Formulário excluído",
  start_evaluation: "Avaliação iniciada",
  submit_evaluation: "Avaliação enviada",
  update_evaluation: "Avaliação atualizada",
  delete_evaluation: "Avaliação excluída",
  create_event: "Evento criado",
  update_event: "Evento atualizado",
  publish_event: "Evento publicado",
  close_event: "Evento encerrado",
  delete_event: "Evento excluído",
  create_solicitation: "Solicitação criada",
  approve_solicitation: "Solicitação aprovada",
  reject_solicitation: "Solicitação rejeitada",
  cancel_solicitation: "Solicitação cancelada",
  create_user: "Usuário criado",
  update_user: "Usuário atualizado",
  delete_user: "Usuário excluído",
  reset_password: "Senha redefinida",
  login: "Login realizado",
  logout: "Logout realizado",
  send_notification: "Notificação enviada",
  read_notification: "Notificação lida",
  delete_notification: "Notificação excluída",
};
