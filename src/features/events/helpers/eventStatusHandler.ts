import { EventStatus, isEventFinished } from "@/features/events/types/event.structure.types";

export const isEventLiveStatus = (status: EventStatus) => {
    return status === "in_progress";
}

// Encerrado ou cancelado: o evento não recebe mais avaliações e seus recursos ficam só pra consulta.
export const isEventClosedStatus = (status?: EventStatus | null) =>
    isEventFinished(status) || status === "cancelled";

// Já começou: em andamento, encerrado ou cancelado — a estrutura (vínculos de sessão etc.) deixa de ser editável.
export const isEventStartedStatus = (status?: EventStatus | null) =>
    status === "in_progress" || isEventClosedStatus(status);

// Como o evento terminou, para as mensagens de bloqueio ("O evento foi encerrado/cancelado").
export const getEventEndedLabel = (status?: EventStatus | null) =>
    status === "cancelled" ? "cancelado" : "encerrado";

// Por que um evento PUBLICADO não pode mais ser despublicado (undefined = pode). Só antes de começar: depois,
// voltar a rascunho derrubaria avaliações em curso ou ressuscitaria um evento encerrado. O backend recusa igual.
export const getUnpublishLockReason = (status?: EventStatus | null): string | undefined => {
    if (isEventClosedStatus(status)) {
        return `O evento foi ${getEventEndedLabel(status)} — não pode mais ser despublicado, pois voltaria a rascunho e seria reagendado.`;
    }
    if (status === "in_progress") {
        return "O evento está em andamento — para interromper, encerre ou cancele o evento em vez de despublicar.";
    }
    return undefined;
};
