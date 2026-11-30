import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import { CurrentEventLiveContext } from "./CurrentEventLiveContext";
import type { CurrentEventLiveProviderProps } from "./types";
import { useGetLiveEvent } from "@/features/events/subfeatures/live/services";

// Casca do evento em andamento — só o que header/tabs precisam pra
// renderizar (EventLiveData). Projetos e avaliações são paginados por
// natureza e vivem em hooks próprios (features/events/hooks/live), não
// aqui — ver plano da rebuild do Evento em Andamento.
//
// O cache da query guarda o envelope da API (`{ data: EventLiveData }`) e o socket do live
// (CurrentEventLiveSocketProvider) o mantém em dia — aqui só se desembrulha o `data`.
export const CurrentEventLiveProvider: React.FC<CurrentEventLiveProviderProps> = ({ children }) => {
  const { id: routeId } = useParams<{ id?: string }>();
  const eventId = routeId ?? null;

  const { data, isLoading, error, refetch } = useGetLiveEvent({ eventId });

  const value = useMemo(
    () => ({
      eventId,
      event: data?.data ?? null,
      isLoading,
      error,
      refetch: async () => {
        await refetch();
      },
    }),
    [eventId, data, isLoading, error, refetch]
  );

  return <CurrentEventLiveContext.Provider value={value}>{children}</CurrentEventLiveContext.Provider>;
};

CurrentEventLiveProvider.displayName = "CurrentEventLiveProvider";
