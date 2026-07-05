import React, { useCallback, useMemo } from "react";
import { useParams } from "react-router-dom";
import { CurrentEventContext } from "./CurrentEventContext";
import useCurrentMyEventService from "@/shared/hooks/api/event/useCurrentMyEventService";
import { CurrentEventProviderProps } from "./types";

export const CurrentEventProvider: React.FC<CurrentEventProviderProps> = ({
  children,
}) => {
  const { slug: routeEventSlug } = useParams<{ slug?: string }>();
  const eventSlug = routeEventSlug ?? null;

  const { event, isLoading, isFetching, refetch, query } =
    useCurrentMyEventService(eventSlug ?? undefined);

  const error = useMemo(() => {
    if (!query) return null;
    const e = query.error;
    if (!e) return null;
    return e instanceof Error ? e : new Error(String(e));
  }, [query]);

  const refetchCurrentEvent = useCallback(async (): Promise<void> => {
    await refetch();
  }, [refetch]);

  const value = useMemo(
    () => ({
      eventSlug,
      // monta o agregado: event é obrigatório, presence ainda não implementado
      currentEvent: event ? { event, presence: null } : null,
      isLoading: Boolean(isLoading || isFetching),
      error: error ?? null,
      refetch: refetchCurrentEvent,
    }),
    [eventSlug, event, isLoading, isFetching, error, refetchCurrentEvent],
  );

  return (
    <CurrentEventContext.Provider value={value}>
      {children}
    </CurrentEventContext.Provider>
  );
};

CurrentEventProvider.displayName = "CurrentEventProvider";
