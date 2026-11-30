import React from "react";
import { LuTrash2, LuUserPlus } from "react-icons/lu";
import { PiSelectionBold } from "react-icons/pi";
import { FcContacts, FcDataConfiguration } from "react-icons/fc";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import EventOrganizerList from "@/features/events/components/_members/EventOrganizerList";
import MembersPillsList from "@/features/user/components/MembersPillsList";
import SearchMembersSection from "@/features/user/components/SearchMembersSection";
import { useEditEventAddMembers } from "@/features/events/subfeatures/edit/contexts/EditEventAddMembersContext";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useAddEventMembersBehavior } from "./hooks/useAddEventMembersBehavior";
import styles from "./AddEventMembersFloatingPanel.module.scss";

const AddEventMembersFloatingPanel: React.FC = () => {
  const { isOpen, close } = useEditEventAddMembers();
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event ?? null;
  const allowDirectAdd = !!event?.settings?.registration?.allowDirectAdd;

  const {
    search,
    setSearch,
    page,
    setPage,
    results,
    totalPages,
    isSearching,
    selected,
    selectedIds,
    organizers,
    nonOrganizerMembers,
    toggleSelect,
    removeSelected,
    assignAsOrganizer,
    unassignAsOrganizer,
    submit,
    reset,
    isSubmitting,
    searchSelectionMode,
    enterSearchSelectionMode,
    cancelSearchSelection,
    confirmSearchSelection,
    toggleSearchPick,
    searchPickedIds,
    searchPicksCount,
    membersSelectionMode,
    toggleMembersSelectionMode,
    membersRemovalSelection,
    removeMarkedMembers,
    clearAllMembers,
  } = useAddEventMembersBehavior({
    eventId: event?.id ?? null,
    allowDirectAdd,
    onDone: close,
    memberIds: event?.memberIds,
  });

  const handleClose = () => {
    reset();
    close();
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={handleClose}
      height="100%"
      size="md"
      overflow="hidden"
    >
      <div className={styles.container}>
        <FloatingPanelHeader
          title={allowDirectAdd ? "Adicionar membros" : "Convidar membros"}
          subtitle={
            allowDirectAdd
              ? "Busque e selecione usuários para adicionar direto ao evento."
              : "Busque e selecione usuários para convidar — eles entram assim que aceitarem o convite."
          }
          icon={LuUserPlus}
          onClose={handleClose}
        />

        <FloatingPanelContent>
          <CustomWrapper fullHeight={false}>
            <SearchMembersSection
              search={search}
              onSearchChange={setSearch}
              results={results}
              isSearching={isSearching}
              selectedIds={selectedIds}
              onToggleSelect={toggleSelect}
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              selectionMode={searchSelectionMode}
              onEnterSelectionMode={enterSearchSelectionMode}
              onCancelSelection={cancelSearchSelection}
              onConfirmSelection={confirmSearchSelection}
              pickedIds={searchPickedIds}
              onTogglePick={toggleSearchPick}
              pickedCount={searchPicksCount}
            />
          </CustomWrapper>

          {allowDirectAdd && (
            <CustomWrapper fullHeight={false}>
              <ContentGroup
                title="Organizadores"
                groupIcon={<FcDataConfiguration size={28} />}
              >
                <EventOrganizerList
                  organizers={organizers}
                  onRemove={removeSelected}
                  onUnassignAsOrganizer={unassignAsOrganizer}
                />
              </ContentGroup>
            </CustomWrapper>
          )}

          <CustomWrapper fullHeight={false}>
            <ContentGroup
              title="Membros selecionados"
              groupIcon={<FcContacts size={28} />}
              smallContent={
                nonOrganizerMembers.length > 0 && (
                  <div className={styles.membersToolbar}>
                    {membersSelectionMode ? (
                      <>
                        <Button
                          type="button"
                          variant="outline"
                          scheme="neutral"
                          size="sm"
                          onClick={toggleMembersSelectionMode}
                        >
                          Cancelar
                        </Button>
                        <Button
                          type="button"
                          variant="filled"
                          scheme="danger"
                          size="sm"
                          leftIcon={LuTrash2}
                          disabled={membersRemovalSelection.isEmpty}
                          onClick={removeMarkedMembers}
                        >
                          {`Remover (${membersRemovalSelection.count})`}
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button
                          type="button"
                          variant="outline"
                          scheme="neutral"
                          size="sm"
                          leftIcon={LuTrash2}
                          onClick={clearAllMembers}
                        >
                          Esvaziar lista
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          scheme="neutral"
                          size="sm"
                          leftIcon={PiSelectionBold}
                          onClick={toggleMembersSelectionMode}
                        >
                          Selecionar
                        </Button>
                      </>
                    )}
                  </div>
                )
              }
            >
              <MembersPillsList
                members={nonOrganizerMembers}
                onRemove={removeSelected}
                onAssignAsOrganizer={
                  allowDirectAdd ? assignAsOrganizer : undefined
                }
                selectionMode={membersSelectionMode}
                selectedIds={membersRemovalSelection.selectedIds}
                onToggleSelect={membersRemovalSelection.toggle}
              />
            </ContentGroup>
          </CustomWrapper>
        </FloatingPanelContent>

        <FloatingPanelFooter>
          <Button
            type="button"
            scheme="neutral"
            variant="outline"
            onClick={handleClose}
          >
            Cancelar
          </Button>
          <Button
            leftIcon={LuUserPlus}
            onClick={submit}
            disabled={selected.length === 0}
            loading={isSubmitting}
          >
            {allowDirectAdd
              ? `Adicionar ${selected.length || ""}`.trim()
              : `Convidar ${selected.length || ""}`.trim()}
          </Button>
        </FloatingPanelFooter>
      </div>
    </BaseFloatingPanel>
  );
};

export default AddEventMembersFloatingPanel;
