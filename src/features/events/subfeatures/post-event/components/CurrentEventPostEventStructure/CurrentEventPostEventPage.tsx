import React from "react";
import { LuActivity, LuChartColumn } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import images from "@/shared/utils/ui/images/images";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useGetPostEvent } from "@/features/events/subfeatures/live/services";
import { usePostEventPublication } from "@/features/events/hooks/usePostEventPublication";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { usePostEventActions } from "./hooks/usePostEventActions";
import PostEventHeader from "./components/PostEventHeader";
import PostEventAttentionBanner from "./components/PostEventAttentionBanner";
import PostEventKpiGrid from "./components/PostEventKpiGrid";
import PostEventProgressCard from "./components/PostEventProgressCard";
import PostEventResultCard from "./components/PostEventResultCard";
import PostEventParticipationSection from "./components/PostEventParticipationSection";
import PostEventProjectsSection from "./components/PostEventProjectsSection";
import PostEventManagementSection from "./components/PostEventManagementSection";
import AwardsManageSection from "@/features/awards/components/AwardsManageSection";
import styles from "./CurrentEventPostEventPage.module.scss";

interface CurrentEventPostEventPageProps {
  event: EventLiveData;
}

const CurrentEventPostEventPage: React.FC<CurrentEventPostEventPageProps> = ({ event }) => {
  const { data: overview = null } = useGetPostEvent(event.id);
  const publication = usePostEventPublication(event, overview?.result ?? null);
  const actions = usePostEventActions(event);
  const canViewAll = event.permissions.canViewAlerts;
  const canManageAwards = event.permissions.canManageEvaluations;

  return (
    <div className={styles.page}>
      <PostEventHeader event={event} actions={actions} />

      {canViewAll && <PostEventAttentionBanner dashboard={event.dashboard} />}

      <PageSectionCard
        title="Visão geral"
        description="Indicadores principais da execução e do resultado."
        icon={LuChartColumn}
        hasDivider={false}
        variant="plain"
      >
        <PostEventKpiGrid event={event} overview={overview} />
      </PageSectionCard>

      <PageSectionCard
        title="Execução e resultado"
        description="Andamento das avaliações e situação da divulgação."
        icon={LuActivity}
        hasDivider={false}
        variant="plain"
      >
        <div className={styles.twoColumns}>
          <PostEventProgressCard
            dashboard={event.dashboard}
            showHint={canViewAll}
            evaluators={overview?.engagement?.evaluators ?? null}
          />
          <PostEventResultCard
            eventId={event.id}
            eventName={event.name}
            eventSlug={event.slug}
            gradesPublic={event.settings?.evaluation?.showGradesToPublic === true}
            result={overview?.result ?? null}
            publication={publication}
          />
        </div>
      </PageSectionCard>

      {(canManageAwards || overview?.result.visibility === "published") && (
        <AwardsManageSection owner={{ type: "event", id: event.id }} canManage={canManageAwards} className={styles.card} />
      )}

      {overview?.participation && (
        <PostEventParticipationSection participation={overview.participation} onOpenEvaluation={actions.openEvaluation} />
      )}

      {canViewAll && (
        <PostEventProjectsSection eventId={event.id} onOpenProject={actions.canOpenProject ? actions.openProject : null} />
      )}

      <PostEventManagementSection actions={actions} publication={publication} engagement={overview?.engagement ?? null} />

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <img src={images.generic_images.logo.santaavalia_icon_default} alt="" aria-hidden="true" />
          <span>
            <strong>Santa Avalia</strong>
            <small title={event.name}>
              © {new Date().getFullYear()} · Pós-evento de {event.name}
            </small>
          </span>
        </div>
        <p className={styles.footerQuote}>Conectando pessoas, avaliando projetos, impulsionando o futuro.</p>
      </footer>

      <ConfirmationFloatingPanel {...publication.confirmationProps} />
      <ConfirmationFloatingPanel {...actions.confirmationProps} />
    </div>
  );
};

export default CurrentEventPostEventPage;
