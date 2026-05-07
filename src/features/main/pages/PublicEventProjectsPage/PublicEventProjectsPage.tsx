import React from "react";
import styles from "./PublicEventProjectsPage.module.scss";
import pageStyles from "../../styles/public-event-page.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import BaseGrid from "@/shared/components/display/grid/BaseGrid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { usePublicEventDetails } from "../../contexts/PublicEventDetailsContext";
import sectionStyles from "../../styles/section-header.module.scss";
import { PublicProjectItemData } from "@/shared/types/features/project/project.item.types";
import { useEventProjectsBehavior } from "./hooks/useEventProjectsBehavior";
import PublicProjectCard from "@/shared/components/display/card/project/PublicProjectCard";
import { projectViewPath } from "@/shared/constants/paths/main/publicProjectPaths";
import clsx from "clsx";
import { MdError } from "react-icons/md";
import { RiFolderOpenFill } from "react-icons/ri";
const PublicEventProjectsPage: React.FC = () => {
  const { eventDetails } = usePublicEventDetails();
  const {
    paginatedProjects,
    isLoading,
    isError,
    errorMessage,
    refetch,
    currentPage,
    totalPages,
    handlePageChange,
    projects,
  } = useEventProjectsBehavior(eventDetails?.id);
  if (!eventDetails) return null;
  return (
    <div className={pageStyles.pageSectionWrapper}>
      <MidSection
        title="Projetos submetidos"
        description="Confira os projetos desenvolvidos e submetidos pelos participantes deste evento. Navegue pelos trabalhos, conheça as equipes e veja as avaliações registradas."
        className={clsx(
          sectionStyles.customSection,
          sectionStyles.customListSection,
        )}
        headerClassName={sectionStyles.customHeader}
        contentClassName={sectionStyles.customContent}
        rightContent={
          <>
            {!isLoading && !isError && projects.length > 0 && (
              <span className={styles.countBadge}>
                {projects.length} projeto{projects.length !== 1 ? "s" : ""}{" "}
                encontrado{projects.length !== 1 ? "s" : ""}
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
          <BaseGrid<PublicProjectItemData>
            items={paginatedProjects}
            renderCard={(project) => (
              <PublicProjectCard
                project={project}
                variant="vertical"
                to={projectViewPath(project.name, project.id)}
                showEventName={false}
              />
            )}
            initialLoading={isLoading}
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
