import React from "react";
import { Link } from "react-router-dom";
import styles from "./PublicProjectDetailsPage.module.scss";
import { usePublicProjectDetails } from "../../contexts/PublicProjectDetailsContext";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import ProjectDisciplinesSection from "./components/ProjectDisciplinesSection";
import ProjectDescriptionSection from "./components/ProjectDescriptionSection";
import ProjectEvaluationsSection from "./components/ProjectEvaluationsSection";
import ProjectTeamSection from "./components/ProjectTeamSection";
import { CompletePublicProjectPaths } from "@/shared/constants/paths/main/publicProjectPaths";
import images from "@/shared/utils/ui/images/images";
import SkeletonPublicProjectDetailsLayout from "./components/SkeletonPublicProjectDetailsLayout";
import { LuArrowLeft, LuCalendarDays, LuFolder } from "react-icons/lu";

const STATUS_LABEL: Record<
  string,
  {
    label: string;
    color: string;
    backgroundColor: string;
  }
> = {
  draft: {
    label: "Rascunho",
    color: "#e4e5e8",
    backgroundColor: "#d2d3d69f",
  },
  submitted: {
    label: "Submetido",
    color: "#b4c2ff",
    backgroundColor: "#1b357b9f",
  },
  presented: {
    label: "Apresentado",
    color: "#b4ffb4",
    backgroundColor: "#1b7b3f9f",
  },
  not_presented: {
    label: "Não Apresentado",
    color: "#ffb4b7",
    backgroundColor: "#7b1b1b9f",
  },
};

const PublicProjectDetailsPage: React.FC = () => {
  const { projectDetails, isLoading, error } = usePublicProjectDetails();
  if (isLoading) {
    return <SkeletonPublicProjectDetailsLayout />;
  }
  if (error || !projectDetails) {
    return (
      <div className={styles.fallbackWrapper}>
        <EmptyStateFallback
          title="Projeto não encontrado"
          description="O projeto que você está procurando não existe ou não está disponível."
          illustrationSrc={
            images.state_images.illustrations.small_calendar_empty
          }
          size="small"
          showCircularBackground
          centered
          cta={
            <ButtonLink
              variant="filled"
              scheme={"primary"}
              radius="pill"
              to={CompletePublicProjectPaths.ROOT}
            >
              Ver Projetos
            </ButtonLink>
          }
        />
      </div>
    );
  }
  const {
    name,
    description,
    longDescription,
    avatarUrl,
    avgGrade,
    evaluationsCount,
    eventName,
    eventAvatarUrl,
    status,
    groupMembers = [],
    disciplines = [],
    evaluations = [],
  } = projectDetails;

  const statusInfo = status ? STATUS_LABEL[status] : null;
  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <Link to={CompletePublicProjectPaths.ROOT} className={styles.backLink}>
          <LuArrowLeft size={16} color="currentColor" />
          <span>Voltar para Projetos</span>
        </Link>
      </div>

      <div className={styles.mediaContainer}>
        <div className={styles.projectImageWrapper}>
          {avatarUrl ? (
            <>
              <img src={avatarUrl} alt={name} className={styles.projectImage} />
              <div className={styles.projectImageOverlay} />
            </>
          ) : (
            <div className={styles.projectImageFallback}>
              <div className={styles.fallbackSpot1} />
              <div className={styles.fallbackSpot2} />
              <LuFolder size={52} color="rgba(255,255,255,0.6)" />
            </div>
          )}

          {statusInfo && (
            <div
              className={styles.statusBadge}
              style={{
                backgroundColor: statusInfo.backgroundColor,
                borderColor: `${statusInfo.color}40`,
                color: statusInfo.color,
              }}
            >
              {statusInfo.label}
            </div>
          )}
        </div>

        {disciplines.length > 0 && (
          <div className={styles.disciplinesWrapper}>
            <ProjectDisciplinesSection disciplines={disciplines} />
          </div>
        )}
      </div>

      <div className={styles.contentContainer}>
        <div className={styles.mainColumn}>
          <div className={styles.titleBlock}>
            <div className={styles.titleLeft}>
              <h1 className={styles.title}>{name}</h1>

              {eventName && (
                <div className={styles.eventBadge}>
                  <div className={styles.eventIconWrapper}>
                    {eventAvatarUrl ? (
                      <img
                        src={eventAvatarUrl}
                        alt={eventName}
                        className={styles.eventIcon}
                      />
                    ) : (
                      <LuCalendarDays size={14} color="#c31432" />
                    )}
                  </div>
                  <span className={styles.eventName}>{eventName}</span>
                </div>
              )}
            </div>

            {avgGrade != null && (
              <div className={styles.gradeContainer}>
                <div className={styles.gradeCircle}>
                  <span className={styles.gradeValue}>
                    {avgGrade.toFixed(1)}
                  </span>
                  <span className={styles.gradeLabel}>nota</span>
                </div>
                {evaluationsCount != null && evaluationsCount > 0 && (
                  <span className={styles.gradeSubtext}>
                    {evaluationsCount} avaliaç
                    {evaluationsCount !== 1 ? "ões" : "ão"}
                  </span>
                )}
              </div>
            )}
          </div>

          <ProjectDescriptionSection
            description={description ?? null}
            longDescription={longDescription}
          />

          <ProjectEvaluationsSection evaluations={evaluations} />
        </div>

        {groupMembers.length > 0 && (
          <div className={styles.sideColumn}>
            <ProjectTeamSection members={groupMembers} />
          </div>
        )}
      </div>
    </div>
  );
};
export default PublicProjectDetailsPage;
