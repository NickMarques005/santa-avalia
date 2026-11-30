import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import MuiTableCellContent from "@/shared/mui/components/table/MuiTableCellContent/MuiTableCellContent";
import styles from "./MembersTableColumns.module.scss";
import { EventMember } from "@/features/events/types/event.types";
import { EventRolePermissionsMap } from "@/features/events/types/event.permissions.types";
import { ROLE_LABELS_SHORT } from "@/shared/types/auth/userRole.types";
import { getInitials } from "@/shared/utils/string/getInitials";
import { formatDateCustom } from "@/shared/utils/date/formatDate";
import { LuEllipsisVertical } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import HoverOverflowListWrap from "@/shared/components/overlay/popover/HoverOverflowListWrap";
import { getEffectiveEventPermission } from "@/shared/utils/permissions/getEffectiveEventPermission";
import { roleCanBeOrganizer } from "@/shared/utils/permissions/eventOrganizerPermissions";
import type { EventRole } from "@/features/events/types/event.structure.types";
import type { EventPermissionKey } from "@/features/events/types/event.permissions.types";
import type { MembersCollaborationEntry } from "@/features/events/contexts/edit/MembersCollaborationContext";

const PERMISSION_LABELS: Partial<Record<EventPermissionKey, string>> = {
  canEditEvent: "Editar evento",
  canManageMembers: "Gerenciar membros",
  canPublish: "Publicar evento",
  canManageSettings: "Configurações",
  canGrade: "Avaliar",
  canManageResources: "Gerenciar recursos",
  canInviteGuests: "Convidar",
  canViewActivities: "Ver atividades",
  canExportData: "Exportar dados",
  canManageSessions: "Gerenciar sessões",
  canManageEvaluations: "Gerenciar avaliações",
  canGenerateReports: "Gerar relatórios",
};

const getRoleStyle = (
  role?: string | null,
): { bg: string; color: string; border: string } => {
  const map: Record<string, { bg: string; color: string; border: string }> = {
    administrador: { bg: "#fef2f2", color: "#b91c1c", border: "#fca5a5" },
    gerente: { bg: "#eff6ff", color: "#1d4ed8", border: "#93c5fd" },
    avaliador: { bg: "#f5f3ff", color: "#7c3aed", border: "#c4b5fd" },
  };
  return map[role ?? ""] ?? { bg: "#f1f5f9", color: "#475569", border: "#cbd5e1" };
};

const getMemberPermissionLabels = (
  member: EventMember,
  eventRoleOverrides?: EventRolePermissionsMap | null,
): string[] => {
  if (member.isOrganizer) return ["Acesso total"];
  if (!member.role) return [];

  return (Object.entries(PERMISSION_LABELS) as [EventPermissionKey, string][])
    .filter(([key]) =>
      getEffectiveEventPermission(member.role as EventRole, key, {
        eventRoleOverrides,
      }),
    )
    .map(([, label]) => label);
};

const JOIN_METHOD_LABELS: Record<string, string> = {
  entry_request: "Solicitou entrada",
  entry_invite: "Convidado",
  direct_add: "Adicionado na criação",
};

interface MembersTableColumnsParams {
  onViewProfile: (username: string) => void;
  onRemoveMember: (member: EventMember) => void;
  onPromoteToOrganizer: (member: EventMember) => void;
  onRemoveOrganizer: (member: EventMember) => void;
  onLeaveEvent: (member: EventMember) => void;
  canManageMembers: boolean;
  // Evento terminado: remover membro fica de fora (o backend também recusa); organização e sair seguem.
  membersLocked?: boolean;
  eventRoleOverrides?: EventRolePermissionsMap | null;
  currentUserId?: string | null;
  organizerCount: number;
  // Presença de objeto (opcional) — quem mais está com o menu de ações desta
  // linha aberto agora, indexado por memberId (ver RDN §4: indicador, nunca
  // lock).
  entriesByTarget?: Map<string, MembersCollaborationEntry[]>;
  onActionsOpenChange?: (memberId: string, open: boolean) => void;
}

export const getMembersTableColumns = ({
  onViewProfile,
  onRemoveMember,
  onPromoteToOrganizer,
  onRemoveOrganizer,
  onLeaveEvent,
  canManageMembers,
  membersLocked = false,
  eventRoleOverrides,
  currentUserId,
  organizerCount,
  entriesByTarget,
  onActionsOpenChange,
}: MembersTableColumnsParams): GridColDef<EventMember>[] => {
  return [
    {
      field: "name",
      headerName: "Membro",
      flex: 2,
      minWidth: 200,
      renderCell: (params: GridRenderCellParams<EventMember>) => {
        const row = params.row;
        return (
          <MuiTableCellContent>
            <div className={styles.avatar}>
              {row.avatar ? (
                <img src={row.avatar} alt={row.name} />
              ) : (
                <span>{getInitials(row.name)}</span>
              )}
            </div>
            <div className={styles.memberInfo}>
              <span className={styles.memberName}>
                {row.name}
                {currentUserId && row.id === currentUserId && (
                  <span className={styles.youBadge}>Você</span>
                )}
              </span>
              {row.email && <span className={styles.memberEmail}>{row.email}</span>}
            </div>
            <ObjectPresenceBadge
              entries={entriesByTarget?.get(row.id) ?? []}
              labelRenderer={(entry) => `${entry.actor.name} está com o menu aberto`}
            />
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "role",
      headerName: "Função",
      flex: 1,
      minWidth: 110,
      renderCell: (params: GridRenderCellParams<EventMember>) => {
        const role = params.value as string | null;
        const roleStyle = getRoleStyle(role);
        return (
          <MuiTableCellContent>
            <span
              className={styles.roleChip}
              style={{
                background: roleStyle.bg,
                color: roleStyle.color,
                borderColor: roleStyle.border,
              }}
            >
              {ROLE_LABELS_SHORT[role as keyof typeof ROLE_LABELS_SHORT] ?? role ?? "—"}
            </span>
            {params.row.isOrganizer && (
              <span className={styles.organizerBadge}>Organizador</span>
            )}
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "permissions",
      headerName: "Permissões",
      flex: 2,
      minWidth: 180,
      sortable: false,
      renderCell: (params: GridRenderCellParams<EventMember>) => {
        const perms = getMemberPermissionLabels(params.row, eventRoleOverrides);
        const visible = perms.slice(0, 2);
        const rest = perms.slice(visible.length);
        return (
          <MuiTableCellContent>
            <div className={styles.permsInner}>
              {visible.map((p) => (
                <span key={p} className={styles.permChip}>{p}</span>
              ))}
              {rest.length > 0 && (
                <HoverOverflowListWrap
                  items={rest}
                  getKey={(p) => p}
                  renderItem={(p) => <span className={styles.popoverPermRow}>{p}</span>}
                  title="Permissões"
                  className={styles.permExtra}
                  ariaLabel={`Mais ${rest.length} permissões de ${params.row.name}`}
                >
                  +{rest.length}
                </HoverOverflowListWrap>
              )}
              {perms.length === 0 && <span className={styles.cellText}>—</span>}
            </div>
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "joinedAt",
      headerName: "Entrou em",
      flex: 1,
      minWidth: 150,
      sortable: false,
      renderCell: (params: GridRenderCellParams<EventMember>) => {
        const row = params.row;
        return (
          <MuiTableCellContent>
            <div className={styles.memberInfo}>
              <span className={styles.cellText}>
                {row.joinedAt ? formatDateCustom(row.joinedAt) : "—"}
              </span>
              {row.joinMethod && (
                <span className={styles.cellSubText}>
                  {JOIN_METHOD_LABELS[row.joinMethod] ?? row.joinMethod}
                </span>
              )}
            </div>
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "actions",
      headerName: "",
      flex: 0,
      width: 64,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams<EventMember>) => {
        const row = params.row;
        const isSelf = !!currentUserId && row.id === currentUserId;

        const managementOptions = [
          ...(canManageMembers
            ? [
                row.isOrganizer
                  ? {
                      label: "Remover organização",
                      value: "remove_organizer",
                      variant: "default" as const,
                    }
                  : {
                      label: "Promover a organizador",
                      value: "promote_organizer",
                      variant: "default" as const,
                      disabled: !roleCanBeOrganizer(row.role),
                    },
              ]
            : []),
          ...(isSelf
            ? [
                {
                  label: "Sair do evento",
                  value: "leave_event",
                  variant: "danger" as const,
                  disabled: row.isOrganizer && organizerCount <= 1,
                },
              ]
            : canManageMembers && !membersLocked
              ? [{ label: "Remover do evento", value: "remove_member", variant: "danger" as const }]
              : []),
        ];

        const rowActionOptions = [
          ...(row.username
            ? [
                {
                  label: "Ver perfil",
                  value: "view_profile",
                  variant: "default" as const,
                  hasBottomDivider: managementOptions.length > 0,
                },
              ]
            : []),
          ...managementOptions,
        ];

        if (rowActionOptions.length === 0) return null;

        return (
          <MuiTableCellContent className={styles.cellActions}>
            <ActionDropdown
              actions={rowActionOptions}
              onSelect={(value) => {
                if (value === "view_profile" && row.username) onViewProfile(row.username);
                if (value === "remove_member") onRemoveMember(row);
                if (value === "promote_organizer") onPromoteToOrganizer(row);
                if (value === "remove_organizer") onRemoveOrganizer(row);
                if (value === "leave_event") onLeaveEvent(row);
              }}
              buttonVariant="outline"
              buttonScheme="neutral"
              icon={LuEllipsisVertical}
              iconSize={16}
              ariaLabel={`Ações de ${row.name}`}
              dropdownMaxWidth={240}
              showChevron={false}
              onOpenChange={(open) => onActionsOpenChange?.(row.id, open)}
            />
          </MuiTableCellContent>
        );
      },
    },
  ];
};
