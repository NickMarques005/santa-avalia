import { format, isValid, parseISO } from "date-fns";
import type { IconType } from "react-icons";
import {
  LuCalendarClock,
  LuCircleCheck,
  LuFilePen,
  LuFlag,
  LuRadio,
  LuTimerOff,
} from "react-icons/lu";
import type { CountdownBannerTone } from "@/shared/components/feedback/banner/DefaultCountdownBanner/types";
import type { AcademicEvent } from "@/shared/types/event/event.types";
import { resolveEventSchedule } from "@/features/events/subfeatures/edit/pages/EditEventGeneralPage/helpers/eventSchedule";

export interface StatusBannerState {
  tone: CountdownBannerTone;
  icon: IconType;
  eyebrow: string;
  title: string;
  description: string;
  // Alvo da contagem (ms). `null` = estado sem relógio.
  countdownTarget: number | null;
}

const toMs = (iso: string | null | undefined): number | null => {
  if (!iso) return null;
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? null : ms;
};

const formatDateTime = (iso: string | null | undefined): string | null => {
  if (!iso) return null;
  const date = parseISO(iso);
  return isValid(date) ? format(date, "dd/MM/yyyy 'às' HH:mm") : null;
};

/**
 * Estado do banner da aba Informações. Segue o `status` do evento (fonte de verdade
 * do ciclo de vida) e usa as datas efetivas (real → efetiva/prorrogada → período),
 * nunca o `period` cru — senão um fim só-data ("2026-11-05") vira meia-noite UTC e o
 * banner diz "Encerrado" com o evento ainda em andamento.
 * Arquivado e cancelado não têm banner (o card de status e o alerta já dizem).
 */
export function resolveStatusBanner(
  event: AcademicEvent,
  now: number,
): StatusBannerState | null {
  if (event.isArchived) return null;

  const { startAt, endAt } = resolveEventSchedule(event);
  const startMs = toMs(startAt);
  const endMs = toMs(endAt);
  const startLabel = formatDateTime(startAt);
  const endLabel = formatDateTime(endAt);

  switch (event.status ?? (event.isPublished ? "upcoming" : "draft")) {
    case "draft":
      return {
        tone: "neutral",
        icon: LuFilePen,
        eyebrow: "Em preparação",
        title: "Evento ainda não publicado",
        description: startLabel
          ? `Início previsto para ${startLabel}. Publique o evento para abrir a contagem regressiva.`
          : "Defina o período e publique o evento para abrir a contagem regressiva.",
        countdownTarget: null,
      };

    case "upcoming":
      if (startMs !== null && startMs > now) {
        return {
          tone: "brand",
          icon: LuCalendarClock,
          eyebrow: "Agendado",
          title: "O evento começa em",
          description: `Início em ${startLabel}.`,
          countdownTarget: startMs,
        };
      }
      // Passou do horário mas o backend ainda não virou o status
      return {
        tone: "brand",
        icon: LuCalendarClock,
        eyebrow: "Agendado",
        title: "Iniciando o evento",
        description: "O horário de início chegou. O evento será iniciado automaticamente em instantes.",
        countdownTarget: null,
      };

    case "in_progress": {
      const extended = Boolean(event.lifecycle?.lastExtension);
      if (endMs !== null && endMs > now) {
        return {
          tone: "live",
          icon: LuRadio,
          eyebrow: "Em andamento",
          title: "Tempo restante",
          description: `${extended ? "Prazo prorrogado até" : "Termina em"} ${endLabel}.`,
          countdownTarget: endMs,
        };
      }
      // Prazo vencido: o evento continua em andamento até alguém encerrar
      return {
        tone: "warning",
        icon: LuTimerOff,
        eyebrow: "Prazo atingido",
        title: "Aguardando encerramento",
        description: endLabel
          ? `O prazo terminou em ${endLabel}. Encerre o evento pelo painel ao vivo ou prorrogue o prazo.`
          : "Encerre o evento pelo painel ao vivo quando as avaliações terminarem.",
        countdownTarget: null,
      };
    }

    case "closed":
      return {
        tone: "closed",
        icon: LuFlag,
        eyebrow: "Encerrado",
        title: "Evento encerrado",
        description: [
          endLabel && `Encerrado em ${endLabel}.`,
          event.lifecycle?.resultsPublishedAt
            ? "Os resultados já foram divulgados."
            : "Os resultados ainda não foram divulgados.",
        ]
          .filter(Boolean)
          .join(" "),
        countdownTarget: null,
      };

    case "completed":
      return {
        tone: "success",
        icon: LuCircleCheck,
        eyebrow: "Concluído",
        title: "Evento concluído",
        description: endLabel
          ? `Encerrado em ${endLabel}, com todas as tarefas finalizadas.`
          : "Todas as tarefas do evento foram finalizadas.",
        countdownTarget: null,
      };

    default:
      return null;
  }
}
