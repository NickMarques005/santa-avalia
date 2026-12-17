import { format, isValid, parseISO } from "date-fns";
import {
  LuActivity,
  LuBan,
  LuCalendarCheck,
  LuCalendarClock,
  LuCalendarRange,
  LuChartBar,
  LuCircleCheckBig,
  LuCopy,
  LuRotateCcw,
  LuFileText,
  LuFlag,
  LuFolderOpen,
  LuGlobe,
  LuHourglass,
  LuPlay,
  LuRocket,
  LuTrophy,
  LuUsers,
} from "react-icons/lu";
import type {
  EventReadinessIssue,
} from "@/features/events/types/event.readiness.types";
import { DAY_MS, formatTimeSpan } from "../../../helpers/formatTimeSpan";
import { resolveEventSchedule } from "../../../helpers/eventSchedule";
import type {
  EventNextAction,
  NextActionHandlers,
  NextActionHighlight,
  NextActionInput,
  NextActionPending,
} from "../types";
import { pluralize } from "@/shared/utils/string/pluralize";

// Faltando menos que isso pro fim, "Encerrar evento" passa na frente de "Acompanhar".
const CLOSE_WINDOW_MS = DAY_MS;

const toMs = (iso: string | null): number | null => {
  if (!iso) return null;
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? null : ms;
};

// "05/11/2026 às 23:59" — mesmo formato do chip da jornada
const formatDateTime = (iso: string | null | undefined): string | null => {
  if (!iso) return null;
  const date = parseISO(iso);
  return isValid(date) ? format(date, "dd/MM/yyyy 'às' HH:mm") : null;
};

// Monta destaques descartando os que não têm valor (data ausente etc.)
const highlights = (
  ...items: Array<Omit<NextActionHighlight, "value"> & { value: string | null }>
): NextActionHighlight[] =>
  items.filter((item): item is NextActionHighlight => Boolean(item.value));

const countLabel = (count: number, singular: string, plural: string) =>
  `${count} ${pluralize(count, singular, plural)}`;

// Contagens que dizem "o que já está montado" no evento
const structureHighlights = (input: NextActionInput) => {
  const projects = input.projectCount;
  const members = input.event.memberIds?.length ?? 0;
  return [
    { id: "projects", icon: LuFolderOpen, label: "Projetos", value: countLabel(projects, "projeto", "projetos") },
    { id: "members", icon: LuUsers, label: "Membros", value: countLabel(members, "membro", "membros") },
  ];
};

const toPendings = (
  issues: EventReadinessIssue[],
  severity: NextActionPending["severity"],
  handlers: NextActionHandlers,
): NextActionPending[] =>
  issues.map((issue) => ({
    id: `${issue.code}-${issue.meta.fixTarget}`,
    label: issue.message,
    severity,
    onResolve: () => handlers.goToReadinessFix(issue.meta.fixTarget),
  }));

// Rascunho → "Publicar evento", com as pendências do backend (bloqueios) ou as
// sugestões (avisos) quando já está tudo liberado.
function resolvePublishAction(
  input: NextActionInput,
  handlers: NextActionHandlers,
): EventNextAction {
  const { permissions, publication } = input;
  const { blockers, warnings, isReadinessLoaded } = publication;
  const hasBlockers = blockers.length > 0;

  const disabledReason = !permissions.canPublish
    ? "Você não tem permissão para publicar este evento"
    : hasBlockers
      ? "Resolva as pendências para publicar"
      : undefined;

  const base: Pick<EventNextAction, "key" | "tone" | "icon" | "title"> = {
    key: "publish",
    tone: "brand",
    icon: LuRocket,
    title: "Publicar evento",
  };

  const cta: EventNextAction["cta"] = {
    label: "Publicar evento",
    icon: LuGlobe,
    onClick: handlers.publish,
    loading: publication.isPublishing,
    disabled: !isReadinessLoaded || hasBlockers || !permissions.canPublish,
    disabledReason,
  };

  if (hasBlockers) {
    return {
      ...base,
      description:
        "O evento precisa ser publicado para ficar visível para os participantes.",
      highlights: [],
      cta,
      pendingsTitle: `${blockers.length} ${pluralize(blockers.length, "pendência", "pendências")} para resolver:`,
      pendings: toPendings(blockers, "blocker", handlers),
    };
  }

  const hasWarnings = isReadinessLoaded && warnings.length > 0;

  return {
    ...base,
    description: isReadinessLoaded
      ? "Está tudo pronto. Publique o evento para torná-lo visível para os participantes."
      : "O evento precisa ser publicado para ficar visível para os participantes.",
    highlights: hasWarnings
      ? []
      : highlights(
          { id: "start", icon: LuCalendarRange, label: "Início previsto", value: formatDateTime(resolveEventSchedule(input.event).startAt) },
          ...structureHighlights(input),
        ),
    cta,
    pendingsTitle: hasWarnings
      ? `${warnings.length} ${pluralize(warnings.length, "sugestão", "sugestões")} antes de publicar:`
      : null,
    pendings: hasWarnings ? toPendings(warnings, "warning", handlers) : [],
  };
}

// Publicado e ainda não começou → preparar os recursos.
function resolveScheduledAction(
  input: NextActionInput,
  handlers: NextActionHandlers,
): EventNextAction {
  const { startAt } = resolveEventSchedule(input.event);
  const startMs = toMs(startAt);
  const remaining = startMs !== null ? startMs - input.now : null;

  return {
    key: "manage_resources",
    tone: "brand",
    icon: LuFolderOpen,
    title: "Gerenciar recursos",
    description:
      remaining !== null && remaining > 0
        ? `O evento está publicado e começa em ${formatTimeSpan(remaining)}. Revise projetos, formulários e avaliadores antes do início.`
        : "O evento está publicado e vai começar em instantes. Confira os recursos antes dos participantes chegarem.",
    highlights: highlights(
      { id: "start", icon: LuCalendarClock, label: "Começa em", value: formatDateTime(startAt) },
      ...structureHighlights(input),
    ),
    cta: {
      label: "Gerenciar recursos",
      icon: LuFolderOpen,
      onClick: handlers.goToResources,
      disabled: !input.permissions.canManageResources,
      disabledReason: "Você não tem permissão para gerenciar os recursos",
    },
    pendingsTitle: null,
    pendings: [],
  };
}

// Em andamento → acompanhar; na reta final (ou prazo vencido) → encerrar.
function resolveLiveAction(
  input: NextActionInput,
  handlers: NextActionHandlers,
): EventNextAction {
  const { startAt, endAt } = resolveEventSchedule(input.event);
  const endMs = toMs(endAt);
  const remaining = endMs !== null ? endMs - input.now : null;
  const extension = input.event.lifecycle?.lastExtension;
  const liveHighlights = highlights(
    { id: "end", icon: LuHourglass, label: extension ? "Prazo prorrogado" : "Prazo final", value: formatDateTime(endAt) },
    { id: "start", icon: LuCalendarCheck, label: "Iniciado em", value: formatDateTime(startAt) },
    ...structureHighlights(input),
  );

  if (remaining !== null && remaining <= CLOSE_WINDOW_MS) {
    return {
      key: "close_event",
      tone: "warning",
      icon: LuFlag,
      title: "Encerrar evento",
      description:
        remaining <= 0
          ? "O prazo de encerramento foi atingido. Revise as avaliações em andamento e encerre o evento."
          : `O evento termina em ${formatTimeSpan(remaining)}. Revise as avaliações em andamento antes de encerrar.`,
      highlights: liveHighlights,
      cta: {
        label: "Ir para o encerramento",
        icon: LuFlag,
        onClick: handlers.goToLive,
      },
      pendingsTitle: null,
      pendings: [],
    };
  }

  return {
    key: "follow_evaluations",
    tone: "brand",
    icon: LuActivity,
    title: "Acompanhar avaliações",
    description:
      "O evento está em andamento. Acompanhe avaliações, participantes e alertas em tempo real.",
    highlights: liveHighlights,
    cta: { label: "Abrir evento ao vivo", icon: LuPlay, onClick: handlers.goToLive },
    pendingsTitle: null,
    pendings: [],
  };
}

// Terminado: falta divulgar os resultados → pós-evento; divulgados → jornada concluída (sem próxima ação).
function resolveFinishedAction(
  input: NextActionInput,
  handlers: NextActionHandlers,
): EventNextAction {
  const publishedAt = input.event.lifecycle?.resultsPublishedAt ?? null;
  const ended = {
    id: "ended",
    icon: LuCalendarCheck,
    label: "Encerrado em",
    value: formatDateTime(resolveEventSchedule(input.event).endAt),
  };

  if (!publishedAt) {
    return {
      key: "publish_results",
      tone: "brand",
      icon: LuTrophy,
      title: "Divulgar resultados",
      description:
        "O evento foi encerrado. Revise as notas e a premiação no pós-evento e divulgue os resultados.",
      highlights: highlights(ended, ...structureHighlights(input)),
      cta: { label: "Ir para o pós-evento", icon: LuChartBar, onClick: handlers.goToPostEvent },
      pendingsTitle: null,
      pendings: [],
    };
  }

  return {
    key: "journey_completed",
    eyebrow: "Tudo pronto",
    tone: "success",
    icon: LuCircleCheckBig,
    title: "Jornada concluída",
    description:
      "O evento foi encerrado e os resultados estão divulgados. Veja no pós-evento as notas, a premiação, a participação e os relatórios.",
    highlights: highlights(
      ended,
      { id: "results", icon: LuTrophy, label: "Resultados divulgados em", value: formatDateTime(publishedAt) },
      ...structureHighlights(input),
    ),
    cta: { label: "Ver pós-evento", icon: LuChartBar, onClick: handlers.goToPostEvent },
    pendingsTitle: null,
    pendings: [],
  };
}

function resolveCancelledAction(
  input: NextActionInput,
  handlers: NextActionHandlers,
): EventNextAction {
  // Quem pode publicar retira o cancelamento (volta a rascunho); os demais só duplicam.
  const canReopen = input.permissions.canPublish && !input.event.isArchived;
  return {
    key: canReopen ? "reopen_event" : "duplicate_event",
    tone: "neutral",
    icon: LuBan,
    title: "Evento cancelado",
    description: canReopen
      ? "Este evento foi cancelado. Retire o cancelamento para voltar ao rascunho com a estrutura de antes de começar, ou duplique-o para um novo evento."
      : "Este evento foi cancelado. Duplique-o para reaproveitar a estrutura em um novo evento.",
    highlights: highlights(
      { id: "cancelled", icon: LuBan, label: "Cancelado em", value: formatDateTime(input.event.lifecycle?.cancelledAt) },
      { id: "reason", icon: LuFileText, label: "Motivo", value: input.event.lifecycle?.cancelReason?.trim() || null },
      ...structureHighlights(input),
    ),
    cta: canReopen
      ? { label: "Retirar cancelamento", icon: LuRotateCcw, onClick: handlers.reopen, loading: input.lifecycle.isReopening }
      : {
          label: "Duplicar evento",
          icon: LuCopy,
          onClick: handlers.duplicate,
          loading: input.lifecycle.isDuplicating,
          disabled: !input.permissions.canDuplicate,
          disabledReason: "Você não tem permissão para duplicar este evento",
        },
    pendingsTitle: null,
    pendings: [],
  };
}

/**
 * Decide qual é a "Próxima ação" do evento. Função pura: o mesmo estado sempre
 * produz a mesma forma. Para criar uma forma nova, adicione um `resolve*Action` e
 * um `case` aqui — a seção renderiza qualquer `EventNextAction` sem mudar.
 */
export function resolveEventNextAction(
  input: NextActionInput,
  handlers: NextActionHandlers,
): EventNextAction {
  switch (input.event.status ?? "draft") {
    case "cancelled":
      return resolveCancelledAction(input, handlers);
    case "closed":
    case "completed":
      return resolveFinishedAction(input, handlers);
    case "in_progress":
      return resolveLiveAction(input, handlers);
    case "upcoming":
      return resolveScheduledAction(input, handlers);
    case "draft":
    default:
      return resolvePublishAction(input, handlers);
  }
}
