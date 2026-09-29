import React, { useCallback, useMemo } from "react";
import { useParams } from "react-router-dom";
import { CurrentEditEventContext } from "./CurrentEditEventContext";
import useCurrentMyEventService from "@/features/events/hooks/useCurrentMyEventService";
import { CurrentEditEventProviderProps } from "./types";

export const CurrentEditEventProvider: React.FC<CurrentEditEventProviderProps> = ({
  children,
}) => {
  const { id: routeEventId } = useParams<{ id?: string }>();
  const eventId = routeEventId ?? null;

  const { event, isLoading, isFetching, refetch, query } =
    useCurrentMyEventService(eventId ?? undefined);

  const error = useMemo(() => {
    if (!query) return null;
    const e = query.error;
    if (!e) return null;
    return e instanceof Error ? e : new Error(String(e));
  }, [query]);

  const refetchCurrentEvent = useCallback(async (): Promise<void> => {
    await refetch();
  }, [refetch]);

  // Memoizado separado do value abaixo: currentEvent só deve trocar de
  // referência quando o evento em si muda, não a cada toggle de
  // isLoading/isFetching (refetches em segundo plano) — do contrário,
  // qualquer consumidor com um efeito dependente de currentEvent?.event
  // (ex: resync de formulários) dispara em re-renders "de bastidor" sem
  // nenhuma mudança real de dado.
  const currentEvent = useMemo(() => (event ? { event } : null), [event]);

  const value = useMemo(
    () => ({
      eventId,
      currentEvent,
      isLoading: Boolean(isLoading || isFetching),
      error: error ?? null,
      refetch: refetchCurrentEvent,
    }),
    [eventId, currentEvent, isLoading, isFetching, error, refetchCurrentEvent],
  );

  return (
    <CurrentEditEventContext.Provider value={value}>
      {children}
    </CurrentEditEventContext.Provider>
  );
};

CurrentEditEventProvider.displayName = "CurrentEditEventProvider";
