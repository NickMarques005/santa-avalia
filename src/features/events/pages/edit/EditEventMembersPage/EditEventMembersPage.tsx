import React, { useMemo } from "react";
import styles from "./EditEventMembersPage.module.scss";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { separateMembersByRole } from "@/shared/utils/event/eventMember.helpers";
import useProfileNavigation from "@/shared/hooks/navigation/nav-types/userProfileNavigation";
import EventMemberPillsList from "./components/EventMemberPillsList";
import { useEventMemberActions } from "./hooks/useEventMemberActions";
import EventMemberGroupControls from "./components/EventMemberGroupControls";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import pageStyles from "../EditEventPages.module.scss";
import { mockAppUsers } from "@/shared/mocks/appUsersMockData";
import { useCurrentEvent } from "@/features/events/contexts/CurrentEventContext";
import CollaboratorsSection from "./components/CollaboratorsSection";
import { FaStar, FaUsers } from "react-icons/fa6";

const EditEventMembersPage: React.FC = () => {
  const { currentEvent } = useCurrentEvent();

  const { hardNavigateToViewProfile } = useProfileNavigation();

  const {
    handleAddMember,
    handleAddOrganizer,
    handleMemberAction,
    handleOrganizerAction,
  } = useEventMemberActions();

  const allMembers = useMemo(() => {
    return currentEvent?.members || [];
  }, [currentEvent]);

  const { organizers, regularMembers } = useMemo(() => {
    return separateMembersByRole(allMembers, currentEvent);
  }, [allMembers, currentEvent]);

  const handleViewProfile = (username: string) => {
    console.log("Ver perfil do usuário:", username);
    hardNavigateToViewProfile(username);
  };

  const hasOrganizers = organizers.length > 0;
  const hasMembers = regularMembers.length > 0;

  return (
    <div className={pageStyles.content}>
      <SectionHeader title="Membros do Evento" />

      <CollaboratorsSection members={mockAppUsers} />

      <div className={pageStyles.sectionContainer}>
        <ContentGroup
          title="Organizadores"
          description="Membros com permissões de organização do evento"
          groupIcon={<FaStar color="currentColor" />}
          groupIconSize={18}
          hasDivider={true}
          smallContent={
            <EventMemberGroupControls
              onAdd={handleAddOrganizer}
              onAction={handleOrganizerAction}
              addLabel="Adicionar"
              isOrganizerControls={true}
            />
          }
        >
          <div className={styles.groupContent}>
            {hasOrganizers ? (
              <EventMemberPillsList
                members={organizers}
                onViewProfile={handleViewProfile}
                maxHeight="350px"
                className={styles.organizersList}
              />
            ) : (
              <div className={styles.emptyWrapper}>
                <EmptyStateFallback
                  title="Nenhum organizador"
                  description="Não há organizadores cadastrados neste evento."
                  icon={<FaStar size={36} color="#cbd5e1" />}
                  size="small"
                  showCircularBackground={true}
                  centered={true}
                />
              </div>
            )}
          </div>
        </ContentGroup>

        {/* Grupo: Membros */}
        <ContentGroup
          title="Membros"
          description="Participantes do evento"
          groupIcon={<FaUsers color="currentColor" />}
          groupIconSize={18}
          hasDivider={true}
          smallContent={
            <EventMemberGroupControls
              onAdd={handleAddMember}
              onAction={handleMemberAction}
              addLabel="Adicionar"
            />
          }
        >
          <div className={styles.groupContent}>
            {hasMembers ? (
              <EventMemberPillsList
                members={regularMembers}
                onViewProfile={handleViewProfile}
                maxHeight="700px"
                className={styles.membersList}
              />
            ) : (
              <div className={styles.emptyWrapper}>
                <EmptyStateFallback
                  title="Nenhum membro"
                  description="Não há membros cadastrados neste evento."
                  icon={<FaUsers size={36} color="#cbd5e1" />}
                  size="small"
                  showCircularBackground={true}
                  centered={true}
                />
              </div>
            )}
          </div>
        </ContentGroup>
      </div>
    </div>
  );
};

export default EditEventMembersPage;
