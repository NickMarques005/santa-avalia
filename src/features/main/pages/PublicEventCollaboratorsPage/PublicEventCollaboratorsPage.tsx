import React from "react";
import { Navigate } from "react-router-dom";
import styles from "./PublicEventCollaboratorsPage.module.scss";
import pageStyles from "../../styles/public-event-page.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import BasePillsList from "@/shared/components/display/list/BasePillsList/BasePillsList";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import UserProfilePillCard from "@/features/main/pages/PublicEventCollaboratorsPage/components/UserProfilePillCard/UserProfilePillCard";
import { usePublicEventDetails } from "../../contexts/PublicEventDetailsContext";
import { useEventCollaboratorsBehavior } from "./hooks/useEventCollaboratorsBehavior";
import sectionStyles from "../../styles/section-header.module.scss";
import type { PublicPerson } from "@/features/events/types/event.public.types";
import { eventTabPath } from "../../constants/publicEventPaths";
import { profileViewPath } from "@/shared/constants/paths/main/profilePaths";
import clsx from "clsx";
import { MdError } from "react-icons/md";
import { FaUsers } from "react-icons/fa6";
const PublicEventCollaboratorsPage: React.FC = () => {
  const { eventDetails, slug } = usePublicEventDetails();
  const showMembers = eventDetails?.display.showMembers !== false;
  const { collaborators, total, isLoading, isError, errorMessage, refetch } =
    useEventCollaboratorsBehavior(slug ?? undefined, showMembers);
  if (!eventDetails) return null;
  // O organizador escondeu os membros: a aba nem aparece, e a URL direta volta para "Detalhes".
  if (!showMembers) return <Navigate to={eventTabPath.details(slug ?? eventDetails.canonicalSlug)} replace />;
  return (
    <div className={pageStyles.pageSectionWrapper}>
      <MidSection
        title="Colaboradores do evento"
        description="Conheça os organizadores, gerentes e avaliadores que fazem parte deste evento. Clique em um colaborador para ver o perfil completo."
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
                {total} colaborador
                {total !== 1 ? "es" : ""} encontrado
                {total !== 1 ? "s" : ""}
              </span>
            )}
          </>
        }
      >
        {isError ? (
          <div className={styles.errorState}>
            <MdError size={18} color="#dc2626" />
            <span>
              {errorMessage ?? "Erro ao carregar colaboradores."}
              <button className={styles.retryButton} onClick={refetch}>
                Tentar novamente
              </button>
            </span>
          </div>
        ) : (
          <BasePillsList<PublicPerson>
            items={collaborators}
            renderPill={({ item }) => (
              <UserProfilePillCard
                user={{ id: item.id, name: item.name, username: item.username ?? undefined, avatar: item.avatarUrl ?? undefined }}
                to={item.username ? profileViewPath(item.username) : undefined}
                className={styles.customCard}
              />
            )}
            initialLoading={isLoading}
            paginatedSkeletonCount={8}
            skeletonClassName={styles.collaboratorSkeleton}
            gap={10}
            emptyComponent={
              <EmptyStateFallback
                title="Nenhum colaborador encontrado neste evento."
                icon={<FaUsers size={36} color="#d1d5db" />}
                showCircularBackground
              />
            }
          />
        )}
      </MidSection>
    </div>
  );
};
export default PublicEventCollaboratorsPage;
