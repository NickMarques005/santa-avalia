import { EventDayCardItem } from "../types";

// Coluna esquerda (desce): cards 1 a 3
export const EVENT_DAY_LEFT_CARDS: EventDayCardItem[] = [
  { id: "sessionFirst", title: "Cada avaliador começa pelos projetos da sessão em andamento" },
  { id: "feed", title: "Progresso das avaliações acompanhado em tempo real" },
  { id: "timer", title: "Tempo de cada avaliação cronometrado, com alerta de excesso" },
];

// Coluna direita (sobe): cards 4 a 6
export const EVENT_DAY_RIGHT_CARDS: EventDayCardItem[] = [
  { id: "autoLifecycle", title: "Abertura e encerramento automáticos no horário programado" },
  { id: "guestLink", title: "Bancas externas avaliam por link, sem criar conta" },
  { id: "incidents", title: "Ausências, reaberturas e prorrogações resolvidas sem parar o evento" },
];

// Mobile: uma fileira só, na ordem 1 a 6
export const EVENT_DAY_CARDS = [...EVENT_DAY_LEFT_CARDS, ...EVENT_DAY_RIGHT_CARDS];
