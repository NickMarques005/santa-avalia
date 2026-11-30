import React from "react";
import styles from "./MembersTableSection.module.scss";
import { EventMember } from "@/shared/types/event/event.types";
import { EventRolePermissionsMap } from "@/shared/types/event/event.permissions.types";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import { GridPaginationModel } from "@mui/x-data-grid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbUsers } from "react-icons/tb";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import { getMembersTableColumns } from "../MembersTableColumns";
import { useMembersCollaboration } from "@/features/events/subfeatures/edit/contexts/MembersCollaborationContext";
import type { UserRole } from "@/shared/types/auth/userRole.types";

interface MembersTableSectionProps {
  members: EventMember[];
  total: number;
  isLoading: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  searchQuery: string;
  onSearchChange: (v: string) => void;
  roleFilter: UserRole | undefined;
  onRoleFilterChange: (v: UserRole | undefined) => void;
  onViewProfile: (username: string) => void;
  onRemoveMember: (member: EventMember) => void;
  onPromoteToOrganizer: (member: EventMember) => void;
  onRemoveOrganizer: (member: EventMember) => void;
  onLeaveEvent: (member: EventMember) => void;
  canManageMembers: boolean;
  membersLocked?: boolean;
  eventRoleOverrides?: EventRolePermissionsMap | null;
  currentUserId?: string | null;
  organizerCount: number;
}

const ROLE_OPTIONS = [
  { label: "Todas as funções", value: "all" },
  { label: "Admin", value: "administrador" },
  { label: "Gerente", value: "gerente" },
  { label: "Avaliador", value: "avaliador" },
];

const MembersTableSection: React.FC<MembersTableSectionProps> = ({
  members,
  total,
  isLoading,
  paginationModel,
  onPaginationModelChange,
  searchQuery,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
  onViewProfile,
  onRemoveMember,
  onPromoteToOrganizer,
  onRemoveOrganizer,
  onLeaveEvent,
  canManageMembers,
  membersLocked,
  eventRoleOverrides,
  currentUserId,
  organizerCount,
}) => {
  // Presença de objeto (opcional) — quem mais está com o menu de ações desta
  // linha aberto agora (ver RDN §4: indicador, nunca lock).
  const { entriesByTarget, announceStart, announceStop } = useMembersCollaboration();

  const columns = React.useMemo(
    () =>
      getMembersTableColumns({
        onViewProfile,
        onRemoveMember,
        onPromoteToOrganizer,
        onRemoveOrganizer,
        onLeaveEvent,
        canManageMembers,
        membersLocked,
        eventRoleOverrides,
        currentUserId,
        organizerCount,
        entriesByTarget,
        onActionsOpenChange: (memberId, open) => {
          if (open) announceStart("member-action", memberId);
          else announceStop(memberId);
        },
      }),
    [
      onViewProfile,
      onRemoveMember,
      onPromoteToOrganizer,
      onRemoveOrganizer,
      onLeaveEvent,
      canManageMembers,
      membersLocked,
      eventRoleOverrides,
      currentUserId,
      organizerCount,
      entriesByTarget,
      announceStart,
      announceStop,
    ],
  );

  const isFilterActive = !!(searchQuery || roleFilter);

  return (
    <div className={styles.section}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <SearchDynamicInputField
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Buscar por nome, e-mail ou usuário..."
            inputSize="md"
            className={styles.searchField}
          />

          <SelectDropdown
            options={ROLE_OPTIONS}
            selected={roleFilter ?? "all"}
            onChange={(v) =>
              onRoleFilterChange(v === "all" ? undefined : (v as UserRole))
            }
            placeholder="Função"
            size="md"
            variant="none"
          />
        </div>
      </div>

      {/* Tabela */}
      <MuiBaseTable<EventMember>
        columns={columns}
        rows={members}
        total={total}
        loading={isLoading}
        paginationMode="server"
        paginationModel={paginationModel}
        onPaginationModelChange={onPaginationModelChange}
        pageSizeOptions={[10, 25, 50]}
        className={styles.tableWrap}
        height={520}
        loadingScheme="primary"
        styleOverrides={{ rowHoverBackground: "#fafafa" }}
        emptyFallback={
          <EmptyStateFallback
            title="Nenhum membro encontrado"
            description={
              isFilterActive
                ? "Tente ajustar os filtros de busca."
                : "Não há membros cadastrados neste evento."
            }
            icon={<TbUsers size={36} color="#cbd5e1" />}
            size="small"
            showCircularBackground
            centered
          />
        }
      />
    </div>
  );
};

export default MembersTableSection;
