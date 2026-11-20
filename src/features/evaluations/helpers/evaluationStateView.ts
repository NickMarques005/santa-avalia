import type { IconType } from "react-icons";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { formatDateCustom } from "@/shared/utils/date/formatDate";
import type { ResourceStatusTone } from "@/shared/constants/component/resource-status-tone.config";
import type { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import images from "@/shared/utils/ui/images/images";
import {
  FaCalendarAlt,
  FaClock,
  FaExclamationTriangle,
  FaHourglassHalf,
  FaLock,
  FaPaperPlane,
  FaPencilAlt,
  FaSearch,
  FaTimesCircle,
  FaUnlockAlt,
  FaUserTimes,
} from "react-icons/fa";

const HOURGLASS_ILLUSTRATION = images.evaluation_images.illustrations.evaluation_results_fallback_hourglass_illustration;

export type EvaluationStateAction = "evaluate" | "continue" | "retry" | "back";

export interface EvaluationStateView {
  tone: ResourceStatusTone;
  icon: IconType;
  // Opcional: no lugar do círculo com `icon`.
  fallbackIllustration?: string;
  title: string;
  description: string;
  details?: { label: string; value: string }[];
  // Índice em EVALUATION_JOURNEY; ausente quando o estado é terminal e fora do percurso (não realizada, não compareceu).
  journeyStep?: number;
  actions?: EvaluationStateAction[];
}

export const EVALUATION_JOURNEY = ["Agendada", "Disponível", "Em andamento", "Enviada"] as const;

const formatDateTime = (iso?: string | null) => (iso ? formatDateCustom(iso, "dd/MM/yyyy 'às' HH:mm") : null);

const buildDetails = (entries: Array<[string, string | null]>) => {
  const details = entries.flatMap(([label, value]) => (value ? [{ label, value }] : []));
  return details.length > 0 ? details : undefined;
};

const evaluatorNameOf = (bundle: EvaluationDetailBundle) =>
  bundle.assignedEvaluators.find((item) => item.userId === bundle.evaluation.evaluatorId)?.name ?? "O avaliador";

// O servidor decide se dá para editar agora (bloqueio, evento encerrado…): sem isso o CTA levaria a uma tela travada.
const answerActions = (bundle: EvaluationDetailBundle, action: "evaluate" | "continue"): EvaluationStateAction[] =>
  bundle.edit && !bundle.edit.allowed ? [] : [action];

const withEditNotice = (bundle: EvaluationDetailBundle, description: string) =>
  bundle.edit && !bundle.edit.allowed && bundle.edit.message ? `${description} ${bundle.edit.message}` : description;

// Avaliação de apresentação não pode falar de "evento" em nenhum texto.
const contextOf = (bundle: EvaluationDetailBundle) => (bundle.presentation ? "a apresentação" : "o evento");
const ofContext = (bundle: EvaluationDetailBundle) => (bundle.presentation ? "da apresentação" : "do evento");

/**
 * O que a visualização mostra no lugar do formulário. `null` = há respostas para exibir (enviada, ou rascunho visto
 * pela gestão). Os demais status não têm respostas: o formulário vazio em leitura parece um bug, então cada um
 * explica por que está vazio e, quando existe um próximo passo do avaliador, oferece-o.
 */
export const resolveViewEvaluationState = (bundle: EvaluationDetailBundle): EvaluationStateView | null => {
  const { evaluation, viewer, availability } = bundle;
  const own = viewer.isEvaluator;
  const name = evaluatorNameOf(bundle);

  switch (evaluation.status) {
    case "scheduled": {
      const opensAt = formatDateTime(availability.sessionStartsAt ?? evaluation.scheduledAt);
      const eventStarted = bundle.event?.status === "in_progress";
      return {
        tone: "info",
        icon: FaCalendarAlt,
        title: own ? "Esta avaliação ainda não abriu" : `A avaliação de ${name} ainda não abriu`,
        description: eventStarted
          ? "Ela fica disponível quando a sessão deste projeto começar. Até lá não há respostas para mostrar."
          : `Ela fica disponível quando ${contextOf(bundle)} começar. Até lá não há respostas para mostrar.`,
        details: buildDetails([["Abre em", opensAt]]),
        journeyStep: 0,
      };
    }
    case "available":
      return {
        tone: "info",
        icon: FaPencilAlt,
        title: own ? "Você ainda não começou esta avaliação" : `${name} ainda não começou a avaliação`,
        description: own
          ? withEditNotice(bundle, "Não há respostas para visualizar. Suas respostas aparecem aqui depois que você enviar.")
          : "Não há respostas para mostrar. Elas aparecem aqui quando a avaliação for enviada.",
        details: buildDetails([["Prazo", formatDateTime(availability.sessionEndsAt)]]),
        journeyStep: 1,
        actions: own ? answerActions(bundle, "evaluate") : undefined,
      };
    case "overdue":
      return {
        tone: "warning",
        icon: FaClock,
        title: own ? "Esta avaliação está atrasada" : `A avaliação de ${name} está atrasada`,
        description: own
          ? withEditNotice(bundle, `A sessão já terminou, mas você ainda pode responder até o fim ${ofContext(bundle)}.`)
          : `A sessão terminou sem que a avaliação fosse iniciada. Ela ainda pode ser respondida até o fim ${ofContext(bundle)}.`,
        details: buildDetails([["Prazo era", formatDateTime(availability.sessionEndsAt)]]),
        journeyStep: 1,
        actions: own ? answerActions(bundle, "evaluate") : undefined,
      };
    case "in_progress":
      if (!own) return null;
      return {
        tone: "warning",
        icon: FaPaperPlane,
        title: "Você ainda não enviou esta avaliação",
        description: withEditNotice(
          bundle,
          "Suas respostas estão salvas como rascunho. Continue de onde parou para enviá-las.",
        ),
        journeyStep: 2,
        actions: answerActions(bundle, "continue"),
      };
    case "not_evaluated":
      return {
        tone: "neutral",
        icon: FaTimesCircle,
        title: own ? "Você não realizou esta avaliação" : `${name} não realizou a avaliação`,
        description: `${bundle.presentation ? "A apresentação foi encerrada" : "O evento terminou"} sem que ela fosse enviada, por isso não há respostas para mostrar.`,
      };
    case "no_show":
      return {
        tone: "neutral",
        icon: FaUserTimes,
        title: "O grupo não compareceu",
        description:
          "A avaliação foi encerrada porque o grupo do projeto não compareceu à apresentação. Não há respostas para mostrar.",
      };
    default:
      return null;
  }
};

/**
 * Por que o avaliador (sem gestão) ainda não vê a nota consolidada do projeto. Os quatro motivos pedem coisas
 * diferentes da pessoa: nada (reservado), esperar o fim do evento, ou enviar a própria avaliação.
 */
export const resolveEvaluatorResultsState = (bundle: EvaluationDetailBundle): EvaluationStateView | null => {
  const { viewer, evaluation } = bundle;

  switch (viewer.projectResultAccess) {
    case "not_released":
      return {
        tone: "neutral",
        icon: FaUnlockAlt,
        title: "A nota do projeto é reservada à organização",
        description: `${bundle.presentation ? "Nesta apresentação" : "Neste evento"}, o resultado consolidado não é compartilhado com os avaliadores. A sua avaliação está logo abaixo.`,
      };
    case "after_event_end":
      if (bundle.presentation) {
        return {
          tone: "info",
          icon: FaHourglassHalf,
          fallbackIllustration: HOURGLASS_ILLUSTRATION,
          title: "O resultado aparece quando a apresentação for encerrada",
          description: "A nota e a posição do projeto ficam disponíveis aqui depois que quem organiza encerrar a apresentação. A sua avaliação está logo abaixo.",
        };
      }
      return {
        tone: "info",
        icon: FaHourglassHalf,
        fallbackIllustration: HOURGLASS_ILLUSTRATION,
        title: "O resultado aparece quando o evento terminar",
        description: "A organização liberou a nota do projeto para os avaliadores. Ela fica disponível aqui assim que o evento for encerrado.",
        details: buildDetails([["Previsto para", formatDateTime(bundle.event?.effectiveEndAt)]]),
      };
    case "needs_submission": {
      const missed = evaluation.status === "not_evaluated" || evaluation.status === "no_show";
      return {
        tone: "warning",
        icon: FaPaperPlane,
        title: missed ? "Esta avaliação não foi enviada" : "Envie sua avaliação para ver o resultado",
        description: missed
          ? "O resultado do projeto só é liberado para quem enviou a própria avaliação."
          : "O resultado do projeto é liberado para quem conclui a própria avaliação.",
        actions: missed ? undefined : answerActions(bundle, evaluation.status === "in_progress" ? "continue" : "evaluate"),
      };
    }
    default:
      return null;
  }
};

export const resolveEvaluationLoadError = (error: Error | null): EvaluationStateView => {
  const status = error instanceof DefaultRequestError ? error.status : null;

  if (status === 403) {
    return {
      tone: "neutral",
      icon: FaLock,
      title: "Você não tem acesso a esta avaliação",
      description: "Só o avaliador responsável e quem gerencia as avaliações podem abri-la.",
      actions: ["back"],
    };
  }
  if (status === 404 || error === null) {
    return {
      tone: "neutral",
      icon: FaSearch,
      title: "Avaliação não encontrada",
      description: "Ela pode ter sido removida ou o link está incorreto.",
      actions: ["back"],
    };
  }
  return {
    tone: "danger",
    icon: FaExclamationTriangle,
    title: "Não foi possível carregar a avaliação",
    description: "Verifique sua conexão e tente novamente.",
    actions: ["retry", "back"],
  };
};

export const RESULTS_LOAD_ERROR_VIEW: EvaluationStateView = {
  tone: "danger",
  icon: FaExclamationTriangle,
  title: "Não foi possível carregar o resultado",
  description: "Verifique sua conexão e tente novamente.",
  actions: ["retry"],
};

export const resolveNoCompletedEvaluationsState = (expectedEvaluators?: number): EvaluationStateView => ({
  tone: "info",
  icon: FaHourglassHalf,
  fallbackIllustration: HOURGLASS_ILLUSTRATION,
  title: "Ainda não há avaliações concluídas",
  description: "A nota consolidada aparece assim que a primeira avaliação deste projeto for enviada.",
  details: expectedEvaluators ? [{ label: "Concluídas", value: `0 de ${expectedEvaluators}` }] : undefined,
});
