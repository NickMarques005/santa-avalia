import React from "react";
import { Navigate } from "react-router-dom";
import styles from "./PublicEventDisciplinesPage.module.scss";
import pageStyles from "../../styles/public-event-page.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import BasePillsList from "@/shared/components/display/list/BasePillsList/BasePillsList";
import { usePublicEventDetails } from "../../contexts/PublicEventDetailsContext";
import { eventTabPath } from "../../constants/publicEventPaths";
import sectionStyles from "../../styles/section-header.module.scss";
import { DisciplineItem } from "@/shared/types/discipline/discipline.types";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import {
  ClickCardTrigger,
  PublicDisciplineHoverCard,
} from "@/features/main/pages/PublicEventDisciplinesPage/components/PublicResourceHoverCards";
import PillDisciplineCard from "@/features/main/pages/PublicEventDisciplinesPage/components/PillDisciplineCard";
import { useEventDisciplinesBehavior } from "./hooks/useEventDisciplinesBehavior";
import clsx from "clsx";
import { MdError, MdSchool } from "react-icons/md";

const PublicEventDisciplinesPage: React.FC = () => {
  const { eventDetails, slug } = usePublicEventDetails();
  const showDisciplines = eventDetails?.display.showDisciplines !== false;
  const { disciplines, total, isLoading, isError, errorMessage, refetch } =
    useEventDisciplinesBehavior(slug ?? undefined, showDisciplines);
  if (!eventDetails) return null;
  // O organizador escondeu as disciplinas: a aba nem aparece, e a URL direta volta para "Detalhes".
  if (!showDisciplines) return <Navigate to={eventTabPath.details(slug ?? eventDetails.canonicalSlug)} replace />;
  return (
    <div className={pageStyles.pageSectionWrapper}>
      <MidSection
        title="Disciplinas vinculadas"
        description="Explore as disciplinas associadas a este evento. Elas representam as áreas de conhecimento abordadas, organizando projetos e avaliações por tema para facilitar a navegação e a descoberta de conteúdos relevantes."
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
                {total} disciplina
                {total !== 1 ? "s" : ""} encontrada
                {total !== 1 ? "s" : ""}.
              </span>
            )}
          </>
        }
      >
        {isError ? (
          <div className={styles.errorState}>
            <MdError size={18} color="#dc2626" />
            <span>
              {errorMessage ?? "Erro ao carregar disciplinas."}
              <button className={styles.retryButton} onClick={refetch}>
                Tentar novamente
              </button>
            </span>
          </div>
        ) : (
          <BasePillsList<DisciplineItem>
            items={disciplines}
            renderPill={({ item }) => (
              <ClickCardTrigger
                width={290}
                className={styles.pillTrigger}
                content={<PublicDisciplineHoverCard discipline={item} />}
              >
                <PillDisciplineCard discipline={item} showIcon />
              </ClickCardTrigger>
            )}
            initialLoading={isLoading}
            paginatedSkeletonCount={8}
            gap={8}
            emptyComponent={
              <EmptyStateFallback
                title={"Nenhuma disciplina vinculada a este evento."}
                icon={<MdSchool size={36} color="#d1d5db" />}
                showCircularBackground
              />
            }
          />
        )}
      </MidSection>
    </div>
  );
};

export default PublicEventDisciplinesPage;
