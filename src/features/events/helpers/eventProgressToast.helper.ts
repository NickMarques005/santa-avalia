import {
  EVENT_SETUP_TASKS,
  PHASE_CARD_BLURBS,
  PHASE_LABELS,
} from "@/features/events/constants/eventMainTasks.constants";
import { taskToastService } from "@/resources/toast/taskToastService";
import type { EventProgressNotification } from "@/features/notifications/services/useGetUnseenEventProgress.api";
import type { NotificationData } from "@/features/notifications/types/notification.types";

// Toasts de marco/fase já exibidos nesta sessão (por evento): o socket do editor, o aviso ao vivo e o catch-up
// podem trazer o mesmo fato — só o primeiro a "reivindicar" mostra o toast.
const shown = new Set<string>();

// Quem acaba de entrar num evento não recebe a rajada de marcos/fases (os já feitos e o que a própria entrada
// concluiu): o resumo vai no popup de início. Depois da janela, os toasts voltam ao normal.
const JOIN_SILENCE_MS = 30_000;
const silencedUntil = new Map<string, number>();

export const silenceEventProgressToasts = (eventId: string) => {
  silencedUntil.set(eventId, Date.now() + JOIN_SILENCE_MS);
};

const isMilestoneKey = (progressKey: string) => progressKey.startsWith("task:") || progressKey.startsWith("phase:");

export const claimEventProgressToast = (eventId: string, progressKey: string): boolean => {
  const id = `${eventId}:${progressKey}`;
  if (shown.has(id)) return false;
  shown.add(id);
  // Silenciado conta como "já mostrado": quem chama segue marcando como visto, e o catch-up não repete depois.
  if (isMilestoneKey(progressKey) && (silencedUntil.get(eventId) ?? 0) > Date.now()) return false;
  return true;
};

export const showEventProgressToast = (item: EventProgressNotification, onViewNextPhase?: () => void) => {
  if (item.kind === "task") {
    const task = EVENT_SETUP_TASKS.find((t) => t.key === item.key);
    if (!task) return;
    const totalTasks = item.totalTasks ?? EVENT_SETUP_TASKS.length;
    taskToastService.mainTaskCompleted({
      label: task.label,
      phaseLabel: PHASE_LABELS[task.phase],
      completedTasks: item.completedTasks ?? 0,
      totalTasks,
      progressDelta: Math.round(100 / totalTasks),
    });
    return;
  }
  if (item.kind !== "phase" || !item.phase) return;
  taskToastService.phaseCompleted({
    phaseLabel: PHASE_LABELS[item.phase],
    phaseNumber: item.phase,
    totalPhases: Object.keys(PHASE_LABELS).length,
    onViewNextPhase,
    nextPhaseLabel: item.nextPhase ? PHASE_LABELS[item.nextPhase] : null,
    nextPhaseBlurb: item.nextPhase ? PHASE_CARD_BLURBS[item.nextPhase] : null,
  });
};

/** Resumo de vários avisos do mesmo evento, ex.: "3 marcos e a Fase 2". */
export const summarizeEventProgress = (items: EventProgressNotification[]): string => {
  const tasks = items.filter((i) => i.kind === "task").length;
  const phases = items.filter((i) => i.kind === "phase" && i.phase).map((i) => i.phase as number);
  const parts: string[] = [];
  if (tasks > 0) parts.push(`${tasks} ${tasks === 1 ? "marco" : "marcos"}`);
  if (phases.length > 0) {
    parts.push(phases.length === 1 ? `a Fase ${phases[0]}` : `as Fases ${phases.join(", ")}`);
  }
  return parts.join(" e ");
};

/** Aviso ao vivo (`notification:new`) → item de progresso; null se não for um aviso de marco/fase. */
export const toEventProgressNotification = (notification: NotificationData): EventProgressNotification | null => {
  if (notification.properties.type !== "event") return null;
  const content = notification.properties.content as { eventId: string; eventName: string; metadata?: Record<string, unknown> };
  if (typeof content.metadata?.progressKey !== "string") return null;
  return {
    id: notification.id,
    eventId: content.eventId,
    eventName: content.eventName,
    ...(content.metadata as Omit<EventProgressNotification, "id" | "eventId" | "eventName">),
  };
};
