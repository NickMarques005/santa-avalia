import {
  NotificationCategory,
  NotificationChannel,
} from "@/features/settings/types/notificationPreferences.types";

export const NOTIFICATION_CATEGORY_CONFIG: Record<NotificationCategory, { title: string; description: string }> = {
  event: {
    title: "Eventos",
    description: "Publicação, lembretes, início e encerramento, mudanças de data e de status.",
  },
  invitation: {
    title: "Convites e participação",
    description: "Convites para eventos, solicitações de entrada e mudanças nos membros.",
  },
  evaluation: {
    title: "Avaliações",
    description: "Atribuições, avaliações pendentes, reabertura e novas rodadas.",
  },
  results: {
    title: "Resultados e relatórios",
    description: "Resultados publicados, relatórios prontos e feedback dos avaliadores.",
  },
  task: {
    title: "Tarefas",
    description: "Tarefas atribuídas a você e prazos próximos ou vencidos.",
  },
  account: {
    title: "Conta e solicitações",
    description: "Segurança da conta, mudança de papel e respostas às suas solicitações.",
  },
};

export const NOTIFICATION_CHANNEL_LABELS: Record<NotificationChannel, string> = {
  inApp: "No app",
  push: "Push",
  email: "E-mail",
};

/**
 * Canais que a política do back (`notificationPolicy.ts`) realmente usa em cada categoria — evita
 * oferecer um switch que não faz nada (ex.: hoje não existe e-mail de avaliação ou de tarefa).
 */
export const NOTIFICATION_CATEGORY_CHANNEL_SUPPORT: Record<NotificationCategory, Record<NotificationChannel, boolean>> = {
  event: { inApp: true, push: true, email: true },
  invitation: { inApp: true, push: true, email: true },
  evaluation: { inApp: true, push: true, email: false },
  results: { inApp: true, push: true, email: true },
  task: { inApp: true, push: true, email: false },
  account: { inApp: true, push: true, email: true },
};

/** Conta/segurança: o in-app não pode ser desligado (o back também garante isso). */
export const NOTIFICATION_REQUIRED_IN_APP: readonly NotificationCategory[] = ["account"];
