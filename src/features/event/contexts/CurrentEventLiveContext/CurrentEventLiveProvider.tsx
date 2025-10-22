import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { CurrentEventLiveContext } from "./CurrentEventLiveContext";
import type { CurrentEventLiveProviderProps } from "./types";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import { makeEventMockWithSlug, mockEventMembers } from "@/shared/mocks/eventViewMockData";

export const CurrentEventLiveProvider: React.FC<CurrentEventLiveProviderProps> = ({ children }) => {
  const { slug: routeSlug } = useParams<{ slug?: string }>();
  const eventSlug = routeSlug ?? null;

  const [event, setEvent] = useState<AcademicEvent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const [liveState, setLiveState] = useState({
    isLive: true,
    participants: mockEventMembers.map(m => ({ id: m.id, name: m.name, avatar: m.avatar ?? undefined })),
    messages: [
      { id: "m-1", fromUserId: mockEventMembers[0].id, text: "Bem-vindos ao evento!", createdAt: new Date().toISOString() }
    ]
  });

  const fetchMock = useCallback(async (slugParam?: string | null) => {
    setIsLoading(true);
    setError(null);
    try {
      await new Promise((r) => setTimeout(r, 500));
      const ev = makeEventMockWithSlug(slugParam ?? undefined);
      setEvent(ev);
      setLiveState(s => ({ ...s, isLive: ev.status === "upcoming" ? true : s.isLive }));
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
      setEvent(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMock(eventSlug);
  }, [eventSlug, fetchMock]);

  const refetch = useCallback(async () => {
    await fetchMock(eventSlug);
  }, [fetchMock, eventSlug]);

  const value = useMemo(() => ({
    eventSlug,
    event,
    isLoading,
    error,
    refetch,
    liveState,
  }), [eventSlug, event, isLoading, error, refetch, liveState]);

  return <CurrentEventLiveContext.Provider value={value}>{children}</CurrentEventLiveContext.Provider>;
};

CurrentEventLiveProvider.displayName = "CurrentEventLiveProvider";
