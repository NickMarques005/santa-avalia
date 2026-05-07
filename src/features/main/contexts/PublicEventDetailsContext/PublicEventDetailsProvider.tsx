import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { PublicEventDetailsContext } from "./PublicEventDetailsContext";
import type {
  PublicEventDetailsContextValue,
  PublicEventDetailsProviderProps,
} from "./types";
import { PublicEventDetails } from "@/shared/types/features/event/public-event.types";
import { mockFetchPublicEventById } from "@/shared/mocks/publicEventDetailsMockData";

export const PublicEventDetailsProvider: React.FC<PublicEventDetailsProviderProps> = ({
  children,
}) => {
  const { id: eventId } = useParams<{ id?: string }>();

  const [eventDetails, setEventDetails] = useState<PublicEventDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchCounterRef = useRef(0);

  const fetchDetails = useCallback(async () => {
    if (!eventId) {
      setIsLoading(false);
      setError(new Error("ID do evento não encontrado na URL."));
      return;
    }

    const currentId = ++fetchCounterRef.current;

    setIsLoading(true);
    setError(null);
    setEventDetails(null);

    try {
      // Substituir por: GET /api/events/public/:id
      const data = await mockFetchPublicEventById(eventId);

      if (fetchCounterRef.current !== currentId) return;
      setEventDetails(data);
    } catch (err) {
      if (fetchCounterRef.current !== currentId) return;
      setError(err instanceof Error ? err : new Error(String(err)));
      setEventDetails(null);
    } finally {
      if (fetchCounterRef.current === currentId) {
        setIsLoading(false);
      }
    }
  }, [eventId]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  const refetch = useCallback(async () => {
    await fetchDetails();
  }, [fetchDetails]);

  const value = useMemo<PublicEventDetailsContextValue>(
    () => ({
      eventId: eventId ?? null,
      eventDetails,
      isLoading,
      error,
      refetch,
    }),
    [eventId, eventDetails, isLoading, error, refetch]
  );

  return (
    <PublicEventDetailsContext.Provider value={value}>
      {children}
    </PublicEventDetailsContext.Provider>
  );
};

PublicEventDetailsProvider.displayName = "PublicEventDetailsProvider";