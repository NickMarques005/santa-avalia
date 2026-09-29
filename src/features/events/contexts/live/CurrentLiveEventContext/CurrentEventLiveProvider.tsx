import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CurrentEventLiveContext } from "./CurrentEventLiveContext";
import type { CurrentEventLiveProviderProps } from "./types";
import { fetchLiveEventBySlug } from "@/features/events/mocks/live";

// Casca do evento em andamento — só o que header/tabs precisam pra
// renderizar (EventLiveData). Projetos e avaliações são paginados por
// natureza e vivem em hooks próprios (features/events/hooks/live), não
// aqui — ver plano da rebuild do Evento em Andamento.
//
// queryFn hoje aponta pro mock; trocar por um service real
// (useRequestQuery-based) no futuro não muda o shape do contexto.
export const CurrentEventLiveProvider: React.FC<CurrentEventLiveProviderProps> = ({ children }) => {
  const { id: routeId } = useParams<{ id?: string }>();
  const eventId = routeId ?? null;

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["events", "live", eventId],
    queryFn: () => fetchLiveEventBySlug(eventId as string),
    enabled: !!eventId,
  });

  const value = useMemo(
    () => ({
      eventId,
      event: data ?? null,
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
