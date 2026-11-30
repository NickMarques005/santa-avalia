import React from "react";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import ToolbarGroup from "@/shared/components/composition/toolbar/ToolbarGroup";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import type { EventInvitationType } from "@/features/events/types/eventInvitation.types";
import type { InvitationSortOption } from "../../hooks/useEditEventInvitationsListBehavior";

const TYPE_OPTIONS: { label: string; value: EventInvitationType | "all" }[] = [
  { label: "Todos", value: "all" },
  { label: "Solicitações", value: "entry_request" },
  { label: "Convites", value: "entry_invite" },
];

const SORT_OPTIONS: { label: string; value: InvitationSortOption }[] = [
  { label: "Mais recentes", value: "recent" },
  { label: "Expira em breve", value: "expiring" },
];

interface EditEventInvitationsControlsProps {
  search: string;
  onSearchChange: (v: string) => void;
  typeFilter: EventInvitationType | "all";
  onTypeFilterChange: (v: EventInvitationType | "all") => void;
  sort: InvitationSortOption;
  onSortChange: (v: InvitationSortOption) => void;
}

const EditEventInvitationsControls: React.FC<EditEventInvitationsControlsProps> = ({
  search,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  sort,
  onSortChange,
}) => {
  const { isMobileLargeDown } = useResponsive();

  return (
    <BaseToolbar>
      <ToolbarRow spacingContent wrap>
        <ToolbarGroup grow wrap={isMobileLargeDown}>
          <SearchWrap
            maxWidth={isMobileLargeDown ? "100%" : "300px"}
            minWidth="220px"
          >
            <SearchDynamicInputField
              value={search}
              onChange={onSearchChange}
              placeholder="Buscar por nome..."
              inputSize="md"
            />
          </SearchWrap>

          <SelectDropdown
            options={TYPE_OPTIONS}
            selected={typeFilter}
            onChange={(v) => onTypeFilterChange(v ?? "all")}
            placeholder="Tipo"
            labelText="Tipo:"
            size="md"
            variant="none"
          />

          <SelectDropdown
            options={SORT_OPTIONS}
            selected={sort}
            onChange={(v) => onSortChange(v ?? "recent")}
            placeholder="Ordenar"
            labelText="Ordenar por:"
            size="md"
            variant="none"
          />
        </ToolbarGroup>
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default EditEventInvitationsControls;
