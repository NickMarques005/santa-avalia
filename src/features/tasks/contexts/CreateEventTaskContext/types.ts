import React from "react";

export interface CreateEventTaskContextValue {
  isOpen: boolean;
  // eventId presente = veio de um lugar que já sabe o evento (ex: aba de
  // tarefas dentro da edição de um evento) — o form nasce com o evento
  // travado. Ausente = visão cross-evento (EventTasksPage) — o form começa
  // com um passo de escolha de evento.
  eventId: string | null;
  open: (eventId?: string) => void;
  close: () => void;
}

export interface CreateEventTaskProviderProps {
  children: React.ReactNode;
}
