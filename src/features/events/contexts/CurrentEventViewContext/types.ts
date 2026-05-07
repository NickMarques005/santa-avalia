import { ActivityBase } from "@/shared/types/features/activity/activity.types";
import { EventCompactResources } from "@/shared/types/features/event/event.compact.resources.types";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import { Project } from "@/shared/types/features/project/project.types";
import { ReportItem } from "@/shared/types/features/report/report.types";

export interface CurrentEventViewContextValue {
  // identificador do evento na rota
  eventSlug: string | null;

  // dados principais
  publicEvent: AcademicEvent | null;
  compactResources: EventCompactResources | null;

  // flags de carregamento
  isLoading: boolean; // carregamento inicial (event + compact)
  isLoadingResources: boolean;
  isLoadingProjects: boolean;
  isLoadingActivities: boolean;
  isLoadingReports: boolean;

  // errors
  error: Error | null;

  // projects (cache/paginado)
  eventProjects: Project[] | null;
  eventProjectsTotal: number | null;

  // activities (cache/paginado)
  eventActivities: ActivityBase[] | null;
  eventActivitiesTotal: number | null;

  // reports (cache/paginado)
  eventReports: ReportItem[] | null;
  eventReportsTotal: number | null;

  // fetchers
  fetchEventProjects: (opts?: { force?: boolean; page?: number; pageSize?: number }) => Promise<{ items: Project[] | null; total: number }>;
  fetchEventActivities: (opts?: { force?: boolean; page?: number; pageSize?: number }) => Promise<{ items: ActivityBase[] | null; total: number }>;
  fetchEventReports: (opts?: { force?: boolean; page?: number; pageSize?: number }) => Promise<{ items: ReportItem[] | null; total: number }>;

  // limpeza de cache
  clearProjectsCache: () => void;
  clearActivitiesCache: () => void;
  clearReportsCache: () => void;

  // força reload do evento e recursos
  refetch: () => Promise<void>;
}

export type CurrentEventViewProviderProps = {
  children: React.ReactNode;
};