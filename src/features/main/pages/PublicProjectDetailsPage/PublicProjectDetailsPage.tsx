import React from "react";
import { Link } from "react-router-dom";
import AwardBadge from "@/features/awards/components/AwardBadge";
import styles from "./PublicProjectDetailsPage.module.scss";
import { usePublicProjectDetails } from "../../contexts/PublicProjectDetailsContext";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import PublicRequestErrorState from "@/features/main/components/PublicRequestErrorState";
import ProjectDisciplinesSection from "./components/ProjectDisciplinesSection";
import ProjectDescriptionSection from "./components/ProjectDescriptionSection";
import ProjectEvaluationsSection from "./components/ProjectEvaluationsSection";
import ProjectTeamSection from "./components/ProjectTeamSection";
import StatusBadge from "@/shared/components/primitives/badge/StatusBadge";
import { CompletePublicProjectPaths } from "@/features/main/constants/publicProjectPaths";
import { eventViewPath } from "@/features/main/constants/publicEventPaths";
import images from "@/shared/utils/ui/images/images";
import SkeletonPublicProjectDetailsLayout from "./components/SkeletonPublicProjectDetailsLayout";
import { LuArrowLeft, LuCalendarDays } from "react-icons/lu";
import { FaFolderOpen } from "react-icons/fa6";

const HERO_BACKGROUND_ILLUSTRATION =
  images.main_images.illustration.public_project_background_illustration;

const formatGrade = (value: number) =>
  value.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  });

const PublicProjectDetailsPage: React.FC = () => {
  const { projectDetails, isLoading, error, notFound, refetch, isRefetching } =
    usePublicProjectDetails();
  if (isLoading) {
    return <SkeletonPublicProjectDetailsLayout />;
  }
  if (!projectDetails) {
    // 404 e falha de rede/429 são coisas diferentes: só o 1º é "não encontrado".
    return (
      <div className={styles.fallbackWrapper}>
        {notFound ? (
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
        ) : (
          <PublicRequestErrorState
            error={error}
            subject="o projeto"
            onRetry={refetch}
            isRetrying={isRefetching}
            size="small"
          />
        )}
      </div>
    );
  }
  const {
    name,
    description,
    avatarUrl,
    avgGrade,
    evaluationsCount,
    maxScore,
    event,
    groupMembers,
    disciplines,
    evaluations,
    evaluationsAccess,
    awards,
  } = projectDetails;

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <Link to={CompletePublicProjectPaths.ROOT} className={styles.backLink}>
          <LuArrowLeft size={16} color="currentColor" />
          <span>Voltar para Projetos</span>
        </Link>
      </div>

      <div className={styles.contentContainer}>
        <div className={styles.mainColumn}>
          <div className={styles.hero}>
            {avatarUrl ? (
              <img src={avatarUrl} alt={name} className={styles.heroImage} />
            ) : (
              <div
                className={styles.heroFallback}
                style={
                  HERO_BACKGROUND_ILLUSTRATION
                    ? ({
                        "--hero-bg-image": `url(${HERO_BACKGROUND_ILLUSTRATION})`,
                      } as React.CSSProperties)
                    : undefined
                }
              >
                <div className={styles.heroIconWrap}>
                  <FaFolderOpen size={48} />
                </div>
              </div>
            )}
          </div>

          <div className={styles.titleBlock}>
            <div className={styles.titleLeft}>
              <h1 className={styles.title}>{name}</h1>

              <Link
                to={eventViewPath(event.slug)}
                className={styles.eventBadge}
              >
                <div className={styles.eventIconWrapper}>
                  {event.avatarUrl ? (
                    <img
                      src={event.avatarUrl}
                      alt={event.name}
                      className={styles.eventIcon}
                    />
                  ) : (
                    <LuCalendarDays size={14} color="#c31432" />
                  )}
                </div>
                <span className={styles.eventName}>{event.name}</span>
              </Link>

              {awards.length > 0 && (
                <div className={styles.awards}>
                  {awards.map((award) => (
                    <AwardBadge key={award.id} name={award.name} icon={award.icon} />
                  ))}
                </div>
              )}
            </div>

            {/* Nota: pública só com "Mostrar a nota dos projetos ao divulgar"; autores e gestão sempre a veem. */}
            {avgGrade != null && (
              <div className={styles.gradeContainer}>
                <div className={styles.gradeCircle}>
                  <span className={styles.gradeValue}>
                    {formatGrade(avgGrade)}
                  </span>
                  <span className={styles.gradeLabel}>
                    {maxScore != null ? `de ${maxScore}` : "nota"}
                  </span>
                </div>
                {evaluationsCount != null && evaluationsCount > 0 && (
                  <span className={styles.gradeSubtext}>
                    {evaluationsCount} avaliaç
                    {evaluationsCount !== 1 ? "ões" : "ão"}
                  </span>
                )}
                {evaluationsAccess.preview && (
                  <StatusBadge
                    label="Prévia · não publicada"
                    tone="danger"
                    size="sm"
                  />
                )}
              </div>
            )}
          </div>

          <ProjectDescriptionSection description={description} />

          <ProjectEvaluationsSection
            evaluations={evaluations}
            access={evaluationsAccess}
            maxScore={maxScore}
            onAccessChanged={refetch}
          />
        </div>

        {(disciplines.length > 0 || groupMembers.length > 0) && (
          <div className={styles.sideColumn}>
            <ProjectDisciplinesSection disciplines={disciplines} />
            {groupMembers.length > 0 && (
              <ProjectTeamSection members={groupMembers} />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
export default PublicProjectDetailsPage;
