import React, { useCallback, useMemo, useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { CurrentEventViewContext } from "./CurrentEventViewContext";
import type { CurrentEventViewProviderProps } from "./types";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import type { Project } from "@/shared/types/features/project/project.types";
import type { EventCompactResources } from "@/shared/types/features/event/event.compact.resources.types";
import type { ActivityBase } from "@/shared/types/features/activity/activity.types";
import type { ReportItem } from "@/shared/types/features/report/report.types";

import {
  makeEventMockWithSlug,
  fetchEventCompactResources,
  fetchEventProjects as mockFetchEventProjects,
} from "@/shared/mocks/eventViewMockData";
import { mockFetchEventActivities } from "@/shared/mocks/eventActivitiesMockData";
import { mockFetchEventReports } from "@/shared/mocks/eventReportsMockData";

export const CurrentEventViewProvider: React.FC<CurrentEventViewProviderProps> = ({ children }) => {
  const { slug: routeSlug } = useParams<{ slug?: string }>();
  const eventSlug = routeSlug ?? null;

  const [publicEvent, setPublicEvent] = useState<AcademicEvent | null>(null);
  const [compactResources, setCompactResources] = useState<EventCompactResources | null>(null);

  // projects + total
  const [eventProjects, setEventProjects] = useState<Project[] | null>(null);
  const [eventProjectsTotal, setEventProjectsTotal] = useState<number | null>(null);

  // activities + total
  const [eventActivities, setEventActivities] = useState<ActivityBase[] | null>(null);
  const [eventActivitiesTotal, setEventActivitiesTotal] = useState<number | null>(null);

  // reports + total
  const [eventReports, setEventReports] = useState<ReportItem[] | null>(null);
  const [eventReportsTotal, setEventReportsTotal] = useState<number | null>(null);

  // loading flags
  const [isLoading, setIsLoading] = useState<boolean>(true); // initial event + compact
  const [isLoadingResources, setIsLoadingResources] = useState<boolean>(false); // compact
  const [isLoadingProjects, setIsLoadingProjects] = useState<boolean>(false); // projects
  const [isLoadingActivities, setIsLoadingActivities] = useState<boolean>(false); // activities
  const [isLoadingReports, setIsLoadingReports] = useState<boolean>(false); // reports

  const [error, setError] = useState<Error | null>(null);

  // counters to avoid race conditions for concurrent fetches
  const projectsFetchCounter = useRef(0);
  const activitiesFetchCounter = useRef(0);
  const reportsFetchCounter = useRef(0);

  // initial load: event + compactResources (no projects)
  useEffect(() => {
    let cancelled = false;

    const runInitial = async () => {
      setIsLoading(true);
      setError(null);
      setCompactResources(null);
      setPublicEvent(null);

      try {
        await new Promise((r) => setTimeout(r, 600));
        const ev = makeEventMockWithSlug(eventSlug ?? undefined);
        if (cancelled) return;
        setPublicEvent(ev);

        setIsLoadingResources(true);
        const resources = await fetchEventCompactResources();
        if (cancelled) return;
        setCompactResources(resources);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error(String(err)));
          setPublicEvent(null);
          setCompactResources(null);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
          setIsLoadingResources(false);
        }
      }
    };

    runInitial();

    return () => {
      cancelled = true;
    };
  }, [eventSlug]);

  // fetch projects on demand (supports pagination params)
  const fetchEventProjects = useCallback(
    async (opts?: { force?: boolean; page?: number; pageSize?: number }) => {
      const { force = false, page = 1, pageSize = 20 } = opts ?? {};

      if (eventProjects && !force && page === 1) {
        return { items: eventProjects, total: eventProjectsTotal ?? eventProjects.length };
      }

      const ev = publicEvent;
      if (!ev) return { items: null, total: 0 };

      const currentFetchId = ++projectsFetchCounter.current;
      setIsLoadingProjects(true);
      setError(null);

      try {
        const res = await mockFetchEventProjects(ev.id, { page, pageSize });

        if (projectsFetchCounter.current !== currentFetchId) return { items: null, total: 0 };

        if (page === 1) {
          setEventProjects(res.items);
        } else {
          setEventProjects((prev) => (prev ? [...prev, ...res.items] : res.items));
        }
        setEventProjectsTotal(res.total);

        return res;
      } catch (err) {
        if (projectsFetchCounter.current === currentFetchId) {
          setError(err instanceof Error ? err : new Error(String(err)));
          setEventProjects(null);
          setEventProjectsTotal(null);
        }
        return { items: null, total: 0 };
      } finally {
        if (projectsFetchCounter.current === currentFetchId) {
          setIsLoadingProjects(false);
        }
      }
    },
    [eventProjects, eventProjectsTotal, publicEvent]
  );

  const clearProjectsCache = useCallback(() => {
    projectsFetchCounter.current++;
    setEventProjects(null);
    setEventProjectsTotal(null);
  }, []);

  // fetch activities on demand (pagination support)
  const fetchEventActivities = useCallback(
    async (opts?: { force?: boolean; page?: number; pageSize?: number }) => {
      const { force = false, page = 1, pageSize = 10 } = opts ?? {};

      if (eventActivities && !force && page === 1) {
        setIsLoadingActivities(false);
        return { items: eventActivities, total: eventActivitiesTotal ?? eventActivities.length };
      }

      const ev = publicEvent;
      // Allow fetching global/app-scoped activities when no event; mock supports that
      if (!ev && !force && page === 1 && eventActivities) {
        setIsLoadingActivities(false);
        return { items: eventActivities, total: eventActivitiesTotal ?? eventActivities.length };
      }

      const currentFetchId = ++activitiesFetchCounter.current;
      setIsLoadingActivities(true);
      setError(null);

      try {
        const res = await mockFetchEventActivities(ev?.id ?? null, { page, pageSize });
        // res = { items: ActivityBase[], total: number }

        if (activitiesFetchCounter.current !== currentFetchId) return { items: null, total: 0 };

        if (page === 1) {
          setEventActivities(res.items);
        } else {
          setEventActivities((prev) => (prev ? [...prev, ...res.items] : res.items));
        }
        setEventActivitiesTotal(res.total);

        return res;
      } catch (err) {
        if (activitiesFetchCounter.current === currentFetchId) {
          setError(err instanceof Error ? err : new Error(String(err)));
          setEventActivities(null);
          setEventActivitiesTotal(null);
        }
        return { items: null, total: 0 };
      } finally {
        if (activitiesFetchCounter.current === currentFetchId) {
          setIsLoadingActivities(false);
        }
      }
    },
    [eventActivities, eventActivitiesTotal, publicEvent]
  );

  const clearActivitiesCache = useCallback(() => {
    activitiesFetchCounter.current++;
    setEventActivities(null);
    setEventActivitiesTotal(null);
  }, []);

  // fetch reports on demand (pagination support)
  const fetchEventReports = useCallback(
    async (opts?: { force?: boolean; page?: number; pageSize?: number }) => {
      const { force = false, page = 1, pageSize = 10 } = opts ?? {};

      if (eventReports && !force && page === 1) {
        return { items: eventReports, total: eventReportsTotal ?? eventReports.length };
      }

      const ev = publicEvent;
      if (!ev) return { items: null, total: 0 };

      const currentFetchId = ++reportsFetchCounter.current;
      setIsLoadingReports(true);
      setError(null);

      try {
        const res = await mockFetchEventReports(ev.id, { page, pageSize });
        // res = { items: ReportItem[], total: number }

        if (reportsFetchCounter.current !== currentFetchId) return { items: null, total: 0 };

        if (page === 1) {
          setEventReports(res.items);
        } else {
          setEventReports((prev) => (prev ? [...prev, ...res.items] : res.items));
        }
        setEventReportsTotal(res.total);

        return res;
      } catch (err) {
        if (reportsFetchCounter.current === currentFetchId) {
          setError(err instanceof Error ? err : new Error(String(err)));
          setEventReports(null);
          setEventReportsTotal(null);
        }
        return { items: null, total: 0 };
      } finally {
        if (reportsFetchCounter.current === currentFetchId) {
          setIsLoadingReports(false);
        }
      }
    },
    [eventReports, eventReportsTotal, publicEvent]
  );

  const clearReportsCache = useCallback(() => {
    reportsFetchCounter.current++;
    setEventReports(null);
    setEventReportsTotal(null);
  }, []);

  // when publicEvent changes (initial event load), fetch first page of activities + reports (non-blocking)
  useEffect(() => {
    let cancelled = false;

    if (!publicEvent) {
      // no event -> clear activities/reports
      setEventActivities(null);
      setEventActivitiesTotal(null);
      setEventReports(null);
      setEventReportsTotal(null);
      return;
    }

    const runInitialRelated = async () => {
      // fetch first page of activities
      try {
        await fetchEventActivities({ force: true, page: 1, pageSize: 10 });
      } catch {
        /* swallow -- error set inside fetchEventActivities */
      }
      if (cancelled) return;

      // fetch first page of reports
      try {
        await fetchEventReports({ force: true, page: 1, pageSize: 10 });
      } catch {
        /* swallow */
      }
    };

    runInitialRelated();

    return () => {
      cancelled = true;
    };
    // intentionally only run when publicEvent changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [publicEvent]);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      await new Promise((r) => setTimeout(r, 600));
      const ev = makeEventMockWithSlug(eventSlug ?? undefined);
      setPublicEvent(ev);
      setIsLoadingResources(true);
      const resources = await fetchEventCompactResources();
      setCompactResources(resources);

      // clear caches so subsequent reads fetch fresh
      clearProjectsCache();
      clearActivitiesCache();
      clearReportsCache();
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
      setPublicEvent(null);
      setCompactResources(null);
    } finally {
      setIsLoading(false);
      setIsLoadingResources(false);
    }
  }, [eventSlug, clearProjectsCache, clearActivitiesCache, clearReportsCache]);

  const value = useMemo(
    () => ({
      eventSlug,
      publicEvent,
      compactResources,
      isLoading,
      isLoadingResources,
      isLoadingProjects,
      isLoadingActivities,
      isLoadingReports,
      error,
      eventProjects,
      eventProjectsTotal,
      eventActivities,
      eventActivitiesTotal,
      eventReports,
      eventReportsTotal,
      fetchEventProjects,
      fetchEventActivities,
      fetchEventReports,
      clearProjectsCache,
      clearActivitiesCache,
      clearReportsCache,
      refetch,
    }),
    [
      eventSlug,
      publicEvent,
      compactResources,
      isLoading,
      isLoadingResources,
      isLoadingProjects,
      isLoadingActivities,
      isLoadingReports,
      error,
      eventProjects,
      eventProjectsTotal,
      eventActivities,
      eventActivitiesTotal,
      eventReports,
      eventReportsTotal,
      fetchEventProjects,
      fetchEventActivities,
      fetchEventReports,
      clearProjectsCache,
      clearActivitiesCache,
      clearReportsCache,
      refetch,
    ]
  );

  return <CurrentEventViewContext.Provider value={value}>{children}</CurrentEventViewContext.Provider>;
};

CurrentEventViewProvider.displayName = "CurrentEventViewProvider";