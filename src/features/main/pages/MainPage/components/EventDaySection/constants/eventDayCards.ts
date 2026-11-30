import { EventDayCardItem } from "../types";

// Coluna esquerda (desce): cards 1 a 5
export const EVENT_DAY_LEFT_CARDS: EventDayCardItem[] = [
  { id: "checklist", title: "Veja o que falta antes do dia", size: "small" },
  { id: "approve", title: "Aprove avaliadores pelo celular", size: "large" },
  { id: "sessionFirst", title: "Cada avaliador vê primeiro os projetos do horário atual", size: "large" },
  { id: "feed", title: "Acompanhe o evento no feed", size: "small" },
  { id: "deadline", title: "Prazo sob controle", size: "small" },
];

// Coluna direita (sobe): cards 6 a 10
export const EVENT_DAY_RIGHT_CARDS: EventDayCardItem[] = [
  { id: "autoLifecycle", title: "O evento começa e termina sozinho", size: "small" },
  { id: "visibility", title: "Escolha quem pode ver", size: "large" },
  { id: "guestLink", title: "Convidados avaliam por link", size: "large" },
  { id: "timer", title: "Cronômetro em cada avaliação", size: "small" },
  { id: "autoClose", title: "O fechamento é automático", size: "small" },
];

// Mobile: uma fileira só, na ordem 1 a 10
export const EVENT_DAY_CARDS = [...EVENT_DAY_LEFT_CARDS, ...EVENT_DAY_RIGHT_CARDS];
