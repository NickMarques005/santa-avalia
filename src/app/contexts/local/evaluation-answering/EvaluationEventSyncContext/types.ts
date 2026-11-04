import type { ReactNode } from "react";

export interface EvaluationEventSyncContextValue {
  // O usuário está "dentro" do evento em andamento (na room dele) por causa desta avaliação — aparece como online no live.
  isOnEvent: boolean;
}

export interface EvaluationEventSyncProviderProps {
  evaluationId: string | undefined;
  children: ReactNode;
}
