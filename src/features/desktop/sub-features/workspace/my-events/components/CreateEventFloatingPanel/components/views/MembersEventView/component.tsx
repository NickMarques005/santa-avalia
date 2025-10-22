import React from "react";
import { useFormContext } from "react-hook-form";
import FormCustomWrapper from "@/shared/components/form/FormCustomWrapper";
import styles from "./MembersEventView.module.scss";
import AddMembersSection from "./components/AddMembersSection";
import MembersPillsList from "./components/MembersPillsList";
import FormGroup from "@/shared/components/form/FormGroup";
import { FcContacts, FcDataConfiguration } from "react-icons/fc";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import useSelectMembersBehavior from "./hooks/useSelectMembersBehavior";
import useGetUsersForMembershipService from "@/shared/hooks/api/event/useGetUserForEventMembershipService";
import { useUser } from "@/app/contexts/global/user/UserContext";
import EventOrganizerList from "./components/EventOrganizerList";

const MembersEventView: React.FC = () => {
  const { user: currentUser } = useUser();
  const { control, setValue } = useFormContext<CreateEventFormValues>();

  // hook de busca
  const usersSearchController = useGetUsersForMembershipService({
    limit: 10,
    debounceMs: 250,
    enabled: true,
  });

  // comportamento de seleção/remoção
  const {
    existingIds,
    organizers,
    visibleMembers,
    addUsersToEvent,
    removeMemberFromEvent,
    assignMemberAsOrganizer,
    unassignMemberAsOrganizer,
  } = useSelectMembersBehavior({
    control,
    setValue,
    currentUser,
  });

  return (
    <div className={styles.viewContainer}>
      <div className={styles.wrapper}>
        <FormCustomWrapper className={styles.midContainer}>
          <AddMembersSection
            onAddUsers={addUsersToEvent}
            excludedIds={existingIds}
            searchSource={{
              setSearch: usersSearchController.setSearch,
              lastResult: usersSearchController.lastResult,
              isLoading: usersSearchController.isLoading,
              fetchNextPage: usersSearchController.fetchNextPage,
              hasNextPage: usersSearchController.hasNextPage,
            }}
          />
        </FormCustomWrapper>

        <FormCustomWrapper>
          <FormGroup title="Organizadores" groupIcon={<FcDataConfiguration size={28} />}>
            <EventOrganizerList
              organizers={organizers}
              onRemove={removeMemberFromEvent}     // remove completamente (membro + owner)
              onUnassignAsOrganizer={unassignMemberAsOrganizer}   // apenas remove o Organizer (mantém como member)
            />
          </FormGroup>
        </FormCustomWrapper>

        <FormCustomWrapper>
          <FormGroup title="Membros vinculados" groupIcon={<FcContacts size={28} />}>
            <MembersPillsList
              members={visibleMembers}
              onRemove={removeMemberFromEvent}
              onAssignAsOrganizer={assignMemberAsOrganizer} />
          </FormGroup>
        </FormCustomWrapper>
      </div>
    </div>
  );
};

export default MembersEventView;