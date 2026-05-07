import { AcademicEvent } from "@/shared/types/features/event/event.types";
import React, { useCallback, useMemo } from "react";
import { useParams } from "react-router-dom";
import { CurrentEventContext } from "./CurrentEventContext";
import useCurrentMyEventService from "@/shared/hooks/api/event/useCurrentMyEventService";
import { CurrentEventProviderProps } from "./types";

export const CurrentEventProvider: React.FC<CurrentEventProviderProps> = ({ children }) => {
  const { slug: routeEventSlug } = useParams<{ slug?: string }>();
  const eventSlug = routeEventSlug ?? null;

  const { event, isLoading, isFetching, refetch, query } = useCurrentMyEventService(eventSlug ?? undefined);

  const error = useMemo(() => {
    // query.error pode ser unknown; normalizar para Error | null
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
      currentEvent: event as AcademicEvent | null,
      isLoading: Boolean(isLoading || isFetching),
      error: error ?? null,
      refetch: refetchCurrentEvent,
    }),
    [eventSlug, event, isLoading, isFetching, error, refetch]
  );

  return <CurrentEventContext.Provider value={value}>{children}</CurrentEventContext.Provider>;
};

CurrentEventProvider.displayName = "CurrentEventProvider";