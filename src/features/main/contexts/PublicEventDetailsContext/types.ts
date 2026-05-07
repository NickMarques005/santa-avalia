import { PublicEventDetails } from "@/shared/types/features/event/public-event.types";

export interface PublicEventDetailsContextValue {
  /** Id do evento lido da URL */
  eventId: string | null;

  /** Dados completos do evento — null enquanto carregando ou em erro */
  eventDetails: PublicEventDetails | null;

  /** Carregamento inicial */
  isLoading: boolean;

  /** Erro ocorrido durante o fetch */
  error: Error | null;

  /** Força novo fetch do evento */
  refetch: () => Promise<void>;
}

export type PublicEventDetailsProviderProps = {
  children: React.ReactNode;
};