import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./OverviewPage.module.scss";
import { useUser } from "@/app/contexts/global/user/UserContext";
import WelcomeUserSection from "./components/sections/WelcomeUserSection";
import CurrentEventSection from "./components/sections/CurrentEventSection";
import StatsCardSection from "./components/sections/StatsCardSection";
import EventWrapperSection from "./components/wrappers/EventOverviewWrapperSection";
import EvaluationOverviewWrapperSection from "./components/wrappers/EvaluationOverviewWrapperSection";
import ActivityEngagementWrapperSection from "./components/wrappers/ActivityEngagementWrapperSection";
import { useGetHomeSummary } from "@/features/home/services/useGetHomeSummary.api";
import { useHomeInsightEvents } from "@/features/home/services/homeInsights.api";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import PageSkeleton from "@/shared/components/feedback/skeleton/page/PageSkeleton";
import SkeletonStatCardGrid from "@/shared/components/feedback/skeleton/stats/SkeletonStatCardGrid";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { useInitialLoading } from "@/shared/hooks/loading/useInitialLoading";

const OverviewPage: React.FC = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const summaryQuery = useGetHomeSummary();
  const summary = summaryQuery.data;

  // O bloco de gestão aparece para gerente/admin; o recorte real (canManageEvaluations) vem do back.
  const isAdminOrManager = user?.role === "administrador" || user?.role === "gerente";
  const insightEventsQuery = useHomeInsightEvents(isAdminOrManager);
  const insightEvents = insightEventsQuery.data;
  // Indicadores da gestão são globais (somam os eventos que gerencio); a lista só alimenta o comparativo de médias.
  const events = insightEvents?.events ?? [];

  // Primeira carga: a saudação já é real (só precisa do usuário); o resto vira skeleton no formato do topo
  // (slider + cards de números) e um loader no fim — as seções de baixo têm carregamento próprio depois.
  const isInitialLoading = useInitialLoading(summaryQuery, insightEventsQuery);

  if (isInitialLoading) {
    return (
      <section className={styles.container}>
        <div className={styles.wrapper}>
          <WelcomeUserSection userName={user?.name} />
          <PageSkeleton sections={[300]} content="none" />
          <SkeletonStatCardGrid count={4} cardHeight={210} />
          <div className={styles.loaderRow}>
            <BaseLoader size={26} color="#a83246" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.container}>
      <div className={styles.wrapper}>
        <WelcomeUserSection userName={user?.name} />
        <CurrentEventSection events={summary?.currentEvents} />
        <StatsCardSection stats={summary?.stats} />

        {isAdminOrManager && (
          <>
            <EventWrapperSection
              onEventClick={(eventId) => navigate(CompleteCurrentEventEditPaths.GENERAL.replace(":id", eventId))}
              onViewAllEvents={() => navigate(CompleteDesktopPaths.WORKSPACE_MY_EVENTS)}
            />
            <EvaluationOverviewWrapperSection events={events} />
          </>
        )}

        <ActivityEngagementWrapperSection />
      </div>
    </section>
  );
};

export default OverviewPage;
