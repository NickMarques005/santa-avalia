import React from "react";
import clsx from "clsx";
import pageStyles from "../EditEventPages.module.scss";
import styles from "./EditEventGeneralPage.module.scss";

import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useGetActivityLastSeen } from "@/features/activities/services/useGetActivityLastSeen.api";
import { useGetEventActivities } from "@/features/activities/services/useGetEventActivities.api";
import { useGetEventActivityStats } from "@/features/activities/services/useGetEventActivityStats.api";
import { useGetEventGeneral } from "@/features/events/services/useGetEventGeneral.api";
import { useEventChecklistProgress } from "./hooks/useEventChecklistProgress";
import { isEventClosedStatus } from "@/features/events/helpers/eventStatusHandler";
import { toAsyncSectionState } from "./helpers/toAsyncSectionState";
import { useInitialLoading } from "@/shared/hooks/loading/useInitialLoading";

import HeaderEventBanner from "./components/HeaderEventBanner";
import EventResourceGridSection from "./components/EventResourceGridSection";
import EventJourneySection from "./components/EventJourneySection";
import EventNextActionSection from "./components/EventNextActionSection";
import PreparationChecklistSection from "./components/PreparationChecklistSection";
import LastActivitySection from "./components/LastActivitySection";
import ProjectDistributionSection from "./components/ProjectDistributionSection";
import EventTasksSection from "./components/EventTasksSection";
import EditEventGeneralSkeleton from "./components/EditEventGeneralSkeleton";

const RECENT_ACTIVITIES_LIMIT = 5;
const PENDING_TASKS_LIMIT = 4;

const EditEventGeneralPage: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();

  const eventId = currentEvent?.event.id ?? "";

  // Checklist de preparação (GET /events/:id/progress) — alimenta a jornada e o checklist
  const checklist = useEventChecklistProgress(eventId);

  // Contagens/variação dos recursos, distribuição de projetos e tarefas pendentes num fetch só
  // (GET /events/:id/general). Revalidado pelo socket da edição quando membros/recursos mudam.
  const generalQuery = useGetEventGeneral({ id: eventId || null, tasksLimit: PENDING_TASKS_LIMIT });
  const general = generalQuery.data?.data;
  const generalLoadState = toAsyncSectionState(generalQuery);

  // Atividades: só leitura aqui (a marcação de lidas é da aba Atividades). Enquanto o
  // last-seen não chega, "não lida" não é conhecido — a seção espera os dois.
  const activitiesQuery = useGetEventActivities({ eventId, limit: RECENT_ACTIVITIES_LIMIT });
  const lastSeenQuery = useGetActivityLastSeen({ scope: "event", eventId });
  const { data: activityStats } = useGetEventActivityStats(eventId);
  const activitiesLoadState = toAsyncSectionState(activitiesQuery, {
    isLoading: lastSeenQuery.isLoading,
    // Falha no last-seen não derruba a lista: sem watermark tudo conta como não lido
    isError: false,
    data: lastSeenQuery.data,
    refetch: lastSeenQuery.refetch,
  });

  // Stat cards e jornada dependem de /general e /progress: sem eles a página mostraria "—" e 0%.
  const isInitialLoading = useInitialLoading(generalQuery, checklist.loadState);

  if (!currentEvent) return null;
  if (isInitialLoading) return <EditEventGeneralSkeleton />;

  const event = currentEvent.event;

  return (
    <div className={clsx(pageStyles.content, pageStyles.maxWidthContainer, styles.page)}>
      <HeaderEventBanner event={event} />

      <EventResourceGridSection eventId={event.id} resources={general?.resources} />

      <EventJourneySection
        event={event}
        progress={checklist.progress}
        completedTasks={checklist.completedTasks}
        pendingTaskLabels={checklist.pendingTaskLabels}
        totalTasks={checklist.totalTasks}
        aside={<EventNextActionSection event={event} />}
      />

      {/* Duas colunas que esticam até a mesma altura: cada coluna é um flex-column cujas
          seções crescem (flex: 1) pra dividir o que sobrar — ver .column no scss */}
      <div className={styles.mainGrid}>
        <div className={styles.column}>
          <PreparationChecklistSection
            eventId={event.id}
            phases={checklist.phases}
            loadState={checklist.loadState}
          />
          <LastActivitySection
            eventId={event.id}
            activities={activitiesQuery.data?.data ?? []}
            activityLastSeen={lastSeenQuery.data ?? null}
            unreadCount={activityStats?.unread}
            maxItems={RECENT_ACTIVITIES_LIMIT}
            loadState={activitiesLoadState}
          />
        </div>

        <div className={styles.column}>
          <ProjectDistributionSection
            eventId={event.id}
            isEventClosed={isEventClosedStatus(event.status)}
            projects={general?.projects}
            loadState={generalLoadState}
          />
          <EventTasksSection
            eventId={event.id}
            tasks={general?.tasks}
            loadState={generalLoadState}
          />
        </div>
      </div>
    </div>
  );
};

export default EditEventGeneralPage;
