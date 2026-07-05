import React from "react";
import styles from "./EditOrganizersSection.module.scss";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { EventMember } from "@/shared/types/features/event/event.types";
import { MdPeople, MdChevronRight } from "react-icons/md";
import { FaUsers } from "react-icons/fa6";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar/ProfileAvatar";

// Mapa legível de UserRole para exibição na UI
const ROLE_LABEL: Record<string, string> = {
  administrador: "Administrador",
  gerente: "Coordenador",
  avaliador: "Avaliador",
};

interface EditOrganizersSectionProps {
  organizers?: EventMember[];
}

const EditOrganizersSection: React.FC<EditOrganizersSectionProps> = ({
  organizers,
}) => {
  const hasOrganizers = organizers && organizers.length > 0;
  // Mostra no máximo 5 na listagem resumida
  const visibleOrganizers = organizers?.slice(0, 5) ?? [];

  const memberRole = (member: EventMember): string => {
    if (member.isOrganizer) {
      return "Organizador";
    }
    if (member.role && ROLE_LABEL[member.role]) {
      return ROLE_LABEL[member.role];
    }
    return member.role || "Desconhecido";
  };

  return (
    <div className={styles.sectionWrapper}>
      <ContentSection
        title="Organizadores"
        groupIcon={MdPeople}
        groupIconSize={20}
        hasDivider={false}
      >
        {hasOrganizers ? (
          <>
            <div className={styles.organizersList}>
              {visibleOrganizers.map((member) => (
                <div key={member.id} className={styles.organizerRow}>
                  <ProfileAvatar
                    avatarImage={member.avatar || undefined}
                    size={44}
                    backgroundColor="#880e39"
                  />
                  <div className={styles.orgInfo}>
                    <span className={styles.orgName}>{member.name}</span>
                    <span className={styles.orgRole}>
                      {memberRole(member)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button className={styles.viewAllBtn} type="button">
              <span>Ver todos os organizadores</span>
              <MdChevronRight size={18} />
            </button>
          </>
        ) : (
          <EmptyStateFallback
            title="Nenhum organizador"
            description="Adicione organizadores para gerenciar este evento."
            icon={<FaUsers aria-hidden="true" />}
            size="small"
            showCircularBackground
            centered
          />
        )}
      </ContentSection>
    </div>
  );
};

export default EditOrganizersSection;
