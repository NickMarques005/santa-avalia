import React from "react";
import styles from "./PublicEventCollaboratorsPage.module.scss";
import pageStyles from "../../styles/public-event-page.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import BasePillsList from "@/shared/components/display/list/BasePillsList/BasePillsList";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import UserProfilePillCard from "@/shared/components/display/card/user/UserProfilePillCard/UserProfilePillCard";
import { usePublicEventDetails } from "../../contexts/PublicEventDetailsContext";
import { useEventCollaboratorsBehavior } from "./hooks/useEventCollaboratorsBehavior";
import sectionStyles from "../../styles/section-header.module.scss";
import { CompactAppUser } from "@/shared/types/user/user.types";
import clsx from "clsx";
import { MdError } from "react-icons/md";
import { FaUsers } from "react-icons/fa6";
const PublicEventCollaboratorsPage: React.FC = () => {
  const { eventDetails } = usePublicEventDetails();
  const { collaborators, isLoading, isError, errorMessage, refetch } =
    useEventCollaboratorsBehavior(eventDetails?.id);
  if (!eventDetails) return null;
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
            {!isLoading && !isError && collaborators.length > 0 && (
              <span className={styles.countBadge}>
                {collaborators.length} colaborador
                {collaborators.length !== 1 ? "es" : ""} encontrado
                {collaborators.length !== 1 ? "s" : ""}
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
          <BasePillsList<CompactAppUser>
            items={collaborators}
            renderPill={({ item }) => (
              <UserProfilePillCard
                user={item}
                to={"#"}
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
