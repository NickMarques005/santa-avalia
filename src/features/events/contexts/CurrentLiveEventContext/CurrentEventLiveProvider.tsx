import React, { useCallback, useEffect, useMemo, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { CurrentEventLiveContext } from "./CurrentEventLiveContext";
import type { CurrentEventLiveProviderProps } from "./types";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import type { Project } from "@/shared/types/features/project/project.types";
import type { FormattedEvaluation } from "@/shared/types/features/evaluation/evaluation.types";
import { mockFetchLiveEvent } from "@/shared/mocks/liveEventMockData";
import { mockFetchLiveEventProjects } from "@/shared/mocks/liveEventProjectsMockData";
import { mockFetchLiveEventEvaluations } from "@/shared/mocks/liveEventEvaluationsMock";

export const CurrentEventLiveProvider: React.FC<CurrentEventLiveProviderProps> = ({ children }) => {
  const { slug: routeSlug } = useParams<{ slug?: string }>();
  const eventSlug = routeSlug ?? null;

  const [event, setEvent] = useState<AcademicEvent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  // projects
  const [liveProjects, setLiveProjects] = useState<Project[] | null>(null);
  const [liveProjectsTotal, setLiveProjectsTotal] = useState<number | null>(null);
  const [isLoadingProjects, setIsLoadingProjects] = useState<boolean>(false);

  // evaluations
  const [liveEvaluations, setLiveEvaluations] = useState<FormattedEvaluation[] | null>(null);
  const [liveEvaluationsTotal, setLiveEvaluationsTotal] = useState<number | null>(null);
  const [isLoadingEvaluations, setIsLoadingEvaluations] = useState<boolean>(false);

  const projectsFetchCounter = useRef(0);
  const evaluationsFetchCounter = useRef(0);

  const [liveState, setLiveState] = useState({
    isLive: true,
    participants: [] as Array<{ id: string; name: string; avatar?: string }>,
    messages: [] as Array<{
      id: string;
      fromUserId: string;
      text: string;
      createdAt: string;
    }>,
  });

  // Fetch inicial do evento
  const fetchEvent = useCallback(async (slugParam: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const ev = await mockFetchLiveEvent(slugParam);
      setEvent(ev);

      // Atualiza o estado ao vivo com os participantes do evento
      setLiveState((s) => ({
        ...s,
        isLive: ev.status === "in_progress",
        participants: ev.members?.slice(0, 12).map((m) => ({
          id: m.id,
          name: m.name,
          avatar: m.avatar ?? undefined,
        })) ?? [],
        messages: [
          {
            id: "m-1",
            fromUserId: ev.members?.[0]?.id ?? "system",
            text: "Bem-vindos ao evento!",
            createdAt: new Date().toISOString(),
          },
        ],
      }));
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
      setEvent(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (eventSlug) {
      fetchEvent(eventSlug);
    }
  }, [eventSlug, fetchEvent]);

  // fetch projects
  const fetchLiveProjects = useCallback(
    async (opts?: { force?: boolean; page?: number; pageSize?: number }) => {
      const { force = false, page = 1, pageSize = 20 } = opts ?? {};

      if (liveProjects && !force && page === 1) {
        return { items: liveProjects, total: liveProjectsTotal ?? liveProjects.length };
      }

      const ev = event;
      if (!ev) return { items: null, total: 0 };

      const currentFetchId = ++projectsFetchCounter.current;
      setIsLoadingProjects(true);

      try {
        const res = await mockFetchLiveEventProjects(ev.id, { page, pageSize });

        if (projectsFetchCounter.current !== currentFetchId) return { items: null, total: 0 };

        if (page === 1) {
          setLiveProjects(res.items);
        } else {
          setLiveProjects((prev) => (prev ? [...prev, ...res.items] : res.items));
        }
        setLiveProjectsTotal(res.total);

        return res;
      } catch (err) {
        console.error(err);
        if (projectsFetchCounter.current === currentFetchId) {
          setLiveProjects(null);
          setLiveProjectsTotal(null);
        }
        return { items: null, total: 0 };
      } finally {
        if (projectsFetchCounter.current === currentFetchId) {
          setIsLoadingProjects(false);
        }
      }
    },
    [liveProjects, liveProjectsTotal, event]
  );

  // fetch evaluations
  const fetchLiveEvaluations = useCallback(
    async (opts?: { force?: boolean; page?: number; pageSize?: number; status?: string }) => {
      const { force = false, page = 1, pageSize = 20, status } = opts ?? {};

      if (liveEvaluations && !force && page === 1 && !status) {
        return { items: liveEvaluations, total: liveEvaluationsTotal ?? liveEvaluations.length };
      }

      const ev = event;
      if (!ev) return { items: null, total: 0 };

      const currentFetchId = ++evaluationsFetchCounter.current;
      setIsLoadingEvaluations(true);

      try {
        const res = await mockFetchLiveEventEvaluations(ev.id, { page, pageSize, status });

        if (evaluationsFetchCounter.current !== currentFetchId) return { items: null, total: 0 };

        if (page === 1) {
          setLiveEvaluations(res.items);
        } else {
          setLiveEvaluations((prev) => (prev ? [...prev, ...res.items] : res.items));
        }
        setLiveEvaluationsTotal(res.total);

        return res;
      } catch (err) {
        console.error(err);
        if (evaluationsFetchCounter.current === currentFetchId) {
          setLiveEvaluations(null);
          setLiveEvaluationsTotal(null);
        }
        return { items: null, total: 0 };
      } finally {
        if (evaluationsFetchCounter.current === currentFetchId) {
          setIsLoadingEvaluations(false);
        }
      }
    },
    [liveEvaluations, liveEvaluationsTotal, event]
  );

  const clearProjectsCache = useCallback(() => {
    projectsFetchCounter.current++;
    setLiveProjects(null);
    setLiveProjectsTotal(null);
  }, []);

  const clearEvaluationsCache = useCallback(() => {
    evaluationsFetchCounter.current++;
    setLiveEvaluations(null);
    setLiveEvaluationsTotal(null);
  }, []);

  const refetch = useCallback(async () => {
    if (eventSlug) {
      await fetchEvent(eventSlug);
      clearProjectsCache();
      clearEvaluationsCache();
    }
  }, [eventSlug, fetchEvent, clearProjectsCache, clearEvaluationsCache]);

  const value = useMemo(
    () => ({
      eventSlug,
      event,
      isLoading,
      error,
      refetch,
      liveState,
      liveProjects,
      liveProjectsTotal,
      isLoadingProjects,
      fetchLiveProjects,
      clearProjectsCache,
      liveEvaluations,
      liveEvaluationsTotal,
      isLoadingEvaluations,
      fetchLiveEvaluations,
      clearEvaluationsCache,
    }),
    [
      eventSlug,
      event,
      isLoading,
      error,
      refetch,
      liveState,
      liveProjects,
      liveProjectsTotal,
      isLoadingProjects,
      fetchLiveProjects,
      clearProjectsCache,
      liveEvaluations,
      liveEvaluationsTotal,
      isLoadingEvaluations,
      fetchLiveEvaluations,
      clearEvaluationsCache,
    ]
  );

  return <CurrentEventLiveContext.Provider value={value}>{children}</CurrentEventLiveContext.Provider>;
};

CurrentEventLiveProvider.displayName = "CurrentEventLiveProvider";