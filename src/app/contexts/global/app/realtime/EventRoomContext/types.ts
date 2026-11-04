import type { ReactNode } from "react";

export interface EventRoomContextValue {
  // Entra na room `event:{id}` (presença + `event:update`/`event:progress`) e devolve o `leave`. Quem entra duas
  // vezes no mesmo evento (live e avaliação, por exemplo) compartilha a mesma inscrição.
  joinEventRoom: (eventId: string) => () => void;
}

export interface EventRoomProviderProps {
  children: ReactNode;
}
