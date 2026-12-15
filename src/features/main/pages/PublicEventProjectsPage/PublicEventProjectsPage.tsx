import React from "react";
import { Navigate } from "react-router-dom";
import styles from "./PublicEventProjectsPage.module.scss";
import pageStyles from "../../styles/public-event-page.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import BaseGrid from "@/shared/components/display/grid/BaseGrid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { usePublicEventDetails } from "../../contexts/PublicEventDetailsContext";
import sectionStyles from "../../styles/section-header.module.scss";
import type { PublicProjectItem } from "@/features/projects/types/project.public.types";
import { useEventProjectsBehavior } from "./hooks/useEventProjectsBehavior";
import PublicProjectCard from "@/features/main/components/_cards/PublicProjectCard";
import SkeletonPublicProjectCard from "@/features/main/components/_cards/SkeletonPublicProjectCard";
import { projectViewPath } from "@/features/main/constants/publicProjectPaths";
import AwardCard from "@/features/awards/components/AwardCard";
import { usePublicEventAwards } from "@/features/projects/services/public";
import { eventTabPath } from "@/features/main/constants/publicEventPaths";
import clsx from "clsx";
import { MdError } from "react-icons/md";
import { RiFolderOpenFill } from "react-icons/ri";

const PublicEventProjectsPage: React.FC = () => {
  const { eventDetails, slug } = usePublicEventDetails();
  const showProjects = eventDetails?.display.showProjects !== false;
  const {
    projects,
    total,
    isLoading,
    isFetching,
    isError,
    errorMessage,
    refetch,
    currentPage,
    totalPages,
    handlePageChange,
  } = useEventProjectsBehavior(slug ?? undefined, { enabled: showProjects });
  const { data: awardsResponse } = usePublicEventAwards(showProjects ? (slug ?? undefined) : undefined);
  const awards = awardsResponse?.data ?? [];

  if (!eventDetails) return null;
  // O organizador escondeu os projetos: a aba nem aparece, e a URL direta volta para "Detalhes".
  if (!showProjects) return <Navigate to={eventTabPath.details(slug ?? eventDetails.canonicalSlug)} replace />;

  return (
    <div className={pageStyles.pageSectionWrapper}>
      {awards.length > 0 && (
        <MidSection
          title="Premiados"
          description="Projetos reconhecidos pela organização do evento."
          className={sectionStyles.customSection}
          headerClassName={sectionStyles.customHeader}
          contentClassName={sectionStyles.customContent}
        >
          <div className={styles.awardsGrid}>
            {awards.map((award) => (
              <AwardCard
                key={award.id}
                award={{
                  name: award.name,
                  description: award.description,
                  icon: award.icon,
                  winners: award.projects.map((project) => ({
                    projectId: project.id,
                    name: project.name,
                    slug: project.slug,
                    image: project.avatarUrl,
                    source: "manual",
                    score: null,
                  })),
                }}
                winnerHref={(winner) => (winner.slug ? projectViewPath(winner.slug) : null)}
              />
            ))}
          </div>
        </MidSection>
      )}
      <MidSection
        title="Projetos submetidos"
        description={
          "Confira os projetos desenvolvidos pelos participantes deste evento. Navegue pelos trabalhos e conheça as equipes."
        }
        className={clsx(
          sectionStyles.customSection,
          sectionStyles.customListSection,
        )}
        headerClassName={sectionStyles.customHeader}
        contentClassName={sectionStyles.customContent}
        rightContent={
          <>
            {!isLoading && !isError && total > 0 && (
              <span className={styles.countBadge}>
                {total} projeto{total !== 1 ? "s" : ""}{" "}
                encontrado{total !== 1 ? "s" : ""}
              </span>
            )}
          </>
        }
      >
        {isError ? (
          <div className={styles.errorState}>
            <MdError size={18} color="#dc2626" />
            <span>
              {errorMessage ?? "Erro ao carregar projetos."}
              <button className={styles.retryButton} onClick={refetch}>
                Tentar novamente
              </button>
            </span>
          </div>
        ) : (
          <BaseGrid<PublicProjectItem>
            items={projects}
            renderCard={(project) => (
              <PublicProjectCard
                project={project}
                to={projectViewPath(project.slug)}
                showEventName={false}
              />
            )}
            initialLoading={isLoading}
            reloadLoading={isFetching && !isLoading}
            skeletonCard={<SkeletonPublicProjectCard showEventName={false} />}
            paginatedSkeletonCount={6}
            paginatedSkeletonRows={2}
            minCardWidth={240}
            maxColumns={4}
            gap={16}
            cardAspectRatio={null}
            emptyComponent={
              <EmptyStateFallback
                title="Nenhum projeto cadastrado neste evento."
                icon={<RiFolderOpenFill size={36} color="#d1d5db" />}
                showCircularBackground
              />
            }
            usePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            paginationSize="md"
            className={styles.customGrid}
          />
        )}
      </MidSection>
    </div>
  );
};
export default PublicEventProjectsPage;
