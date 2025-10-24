import React, { useMemo } from "react";
import styles from "./EditEventMembersPage.module.scss";
import FormGroup from "@/shared/components/form/FormGroup";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { separateMembersByRole } from "@/shared/utils/event/eventMember.helpers";
import { useCurrentEvent } from "@/features/event/contexts/CurrentEventContext";
import useProfileNavigation from "@/shared/hooks/navigation/nav-types/userProfileNavigation";
import EventMemberPillsList from "../../../components/edit/members/EventMemberPillsList";
import { useEventMemberActions } from "../../../hooks/edit/useEventMemberActions";
import EventMemberGroupControls from "../../../components/edit/members/EventMemberGroupControls";
import FormHeader from "@/shared/components/form/FormHeader";

const EditEventMembersPage: React.FC = () => {
  const { currentEvent } = useCurrentEvent();
  const { hardNavigateToViewProfile } = useProfileNavigation();

  const {
    handleAddMember,
    handleAddOrganizer,
    handleMemberAction,
    handleOrganizerAction } = useEventMemberActions();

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
    <div className={styles.content}>
      <FormHeader
        title="Membros do Evento"
      />

      <div className={styles.groups}>
        {/* Grupo: Organizadores */}
        <FormGroup
          title="Organizadores"
          description="Membros com permissões de organização do evento"
          groupIcon="FaStar"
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
                  icon={
                    <BaseIcon
                      name="FaStar"
                      size={36}
                      color="#cbd5e1"
                    />
                  }
                  size="small"
                  showCircularBackground={true}
                  centered={true}
                />
              </div>
            )}
          </div>
        </FormGroup>

        {/* Grupo: Membros */}
        <FormGroup
          title="Membros"
          description="Participantes do evento"
          groupIcon="FaUsers"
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
                  icon={
                    <BaseIcon
                      name="FaUsers"
                      size={36}
                      color="#cbd5e1"
                    />
                  }
                  size="small"
                  showCircularBackground={true}
                  centered={true}
                />
              </div>
            )}
          </div>
        </FormGroup>
      </div>
    </div>
  );
};

export default EditEventMembersPage;