import React from "react";
import { LuUserPlus } from "react-icons/lu";
import { FcContacts } from "react-icons/fc";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import Button from "@/shared/components/controls/toggle/button/Button";
import SearchMembersSection from "@/features/user/components/SearchMembersSection";
import MembersPillsList from "@/features/user/components/MembersPillsList";
import { useAddPresentationMembers } from "./hooks/useAddPresentationMembers";
import type { AddPresentationMembersFloatingPanelProps } from "./types";

// Busca usuários e adiciona vários de uma vez à apresentação.
const AddPresentationMembersFloatingPanel: React.FC<AddPresentationMembersFloatingPanelProps> = (props) => {
  const members = useAddPresentationMembers(props);
  const count = members.selectedUsers.length;

  return (
    <BaseFloatingPanel isOpen={props.isOpen} onClose={members.close} size="md" height="100%">
      <FloatingPanelHeader
        title="Adicionar membros"
        subtitle="Busque e selecione quem vai participar da apresentação. Gerentes e administradores também poderão gerenciá-la."
        icon={LuUserPlus}
        onClose={members.close}
      />

      <FloatingPanelContent>
        <CustomWrapper fullHeight={false}>
          <SearchMembersSection
            search={members.search}
            onSearchChange={members.setSearch}
            results={members.results}
            isSearching={members.isSearching}
            selectedIds={members.lockedIds}
            onToggleSelect={members.toggleSelect}
            page={members.page}
            totalPages={members.totalPages}
            onPageChange={members.setPage}
            selectionMode={members.selectionMode}
            onEnterSelectionMode={members.enterSelectionMode}
            onCancelSelection={members.cancelSelection}
            onConfirmSelection={members.confirmSelection}
            pickedIds={members.pickedIds}
            onTogglePick={members.togglePick}
            pickedCount={members.pickedCount}
          />
        </CustomWrapper>

        <CustomWrapper fullHeight={false}>
          <ContentGroup title="Selecionados" groupIcon={<FcContacts size={28} />}>
            <MembersPillsList members={members.selectedUsers} onRemove={members.removeSelected} />
          </ContentGroup>
        </CustomWrapper>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button type="button" variant="outline" scheme="neutral" onClick={members.close}>
          Cancelar
        </Button>
        <Button leftIcon={LuUserPlus} onClick={members.submit} disabled={count === 0} loading={members.isSubmitting}>
          {`Adicionar ${count || ""}`.trim()}
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default AddPresentationMembersFloatingPanel;
