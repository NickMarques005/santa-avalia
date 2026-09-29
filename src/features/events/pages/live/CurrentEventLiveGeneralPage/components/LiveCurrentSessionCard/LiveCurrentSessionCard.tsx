import React from "react";
import { TbActivity, TbClock, TbMapPin, TbPresentation } from "react-icons/tb";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import { formatLiveTimeRange } from "@/features/events/helpers/live/formatLiveClock";
import type { Occurrence } from "@/shared/types/features/period/period.types";
import type { LiveSessionOverview } from "@/features/events/types/event.live.overview.types";
import LiveSessionProjectChip from "../LiveSessionProjectChip/LiveSessionProjectChip";
import styles from "./LiveCurrentSessionCard.module.scss";

interface LiveCurrentSessionCardProps {
  session: LiveSessionOverview | null;
  nextOccurrence: Occurrence | null;
  isLoading: boolean;
}

// Feito do zero (não usa PageSectionCard) porque o header colorido e a
// estrutura de corpo são próprios desta seção — tipografia e espaçamentos
// seguem o PageSectionCard pra não destoar do restante da página.
const LiveCurrentSessionCard: React.FC<LiveCurrentSessionCardProps> = ({ session, nextOccurrence, isLoading }) => {
  const renderBody = () => {
    if (isLoading) {
      return (
        <div className={styles.skeletonBody} aria-busy="true">
          <div className={styles.skeletonLine} style={{ width: "45%" }} />
          <div className={styles.skeletonLine} style={{ width: "30%" }} />
          <div className={styles.skeletonBlock} />
        </div>
      );
    }

    if (!session) {
      const nextTitle = nextOccurrence?.meta?.title;
      return (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>
            <TbPresentation size={26} />
          </span>
          <p className={styles.emptyTitle}>Nenhuma sessão em andamento</p>
          <p className={styles.emptyText}>
            {nextOccurrence
              ? `Próxima sessão${nextTitle ? `: ${nextTitle}` : ""} às ${formatLiveTimeRange(
                  nextOccurrence.startsAt,
                  nextOccurrence.endsAt,
                )}.`
              : "Não há mais sessões programadas para hoje."}
          </p>
        </div>
      );
    }

    const { occurrence, projects, totalProjects, completedProjects, totalEvaluations, completedEvaluations } = session;
    const meta = occurrence.meta;
    const progress = totalProjects > 0 ? (completedProjects / totalProjects) * 100 : 0;

    return (
      <div className={styles.body}>
        <div className={styles.sessionInfo}>
          <span className={styles.thumb} aria-hidden="true">
            <TbPresentation size={30} />
          </span>
          <div className={styles.sessionText}>
            <h4 className={styles.sessionTitle}>{meta?.title ?? "Sessão em andamento"}</h4>
            <div className={styles.metaRow}>
              <span className={styles.metaItem}>
                <TbClock size={15} />
                {formatLiveTimeRange(occurrence.startsAt, occurrence.endsAt)}
              </span>
              {(meta?.location || meta?.isVirtual) && (
                <span className={styles.metaItem}>
                  <TbMapPin size={15} />
                  {meta.isVirtual ? "Online" : meta.location}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.projectsBlock}>
          <p className={styles.blockLabel}>Projetos atribuídos a esta sessão</p>
          {projects.length > 0 ? (
            <ul className={styles.projectGrid}>
              {projects.map((project) => (
                <LiveSessionProjectChip key={project.projectId} project={project} />
              ))}
            </ul>
          ) : (
            <p className={styles.emptyText}>Nenhum vínculo de avaliação foi designado a esta sessão.</p>
          )}
        </div>

        <div className={styles.progressBlock}>
          <GenericProgressBar progress={progress} height={8} color="#14b8a6" animated />
          <div className={styles.progressCaption}>
            <span>
              {completedProjects} de {totalProjects} {totalProjects === 1 ? "projeto avaliado" : "projetos avaliados"}{" "}
              nesta sessão
            </span>
            <span className={styles.progressEvaluations}>
              {completedEvaluations}/{totalEvaluations} avaliações
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className={styles.card}>
      <header className={styles.head}>
        <span className={styles.headIcon}>
          <TbActivity size={22} />
        </span>
        <h3 className={styles.headTitle}>Sessão Atual</h3>
      </header>
      {renderBody()}
    </section>
  );
};

export default LiveCurrentSessionCard;
