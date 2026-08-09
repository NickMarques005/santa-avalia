import {
  GridColDef,
  GridRenderCellParams,
  GridColumnVisibilityModel,
} from "@mui/x-data-grid";
import styles from "./ManageUsersTableColumns.module.scss";
import { AppUser, AppUserStatus } from "@/features/user/types/user.types";
import { ROLE_LABELS } from "@/shared/types/auth/userRole.types";
import { formatMessageTime } from "@/shared/utils/date/formatDate";
import { ProviderId } from "@/shared/types/auth/authProvider.types";
import clsx from "clsx";
import { LuPencilLine, LuTrash2, LuEllipsisVertical } from "react-icons/lu";
import ProviderBadge from "@/shared/components/primitives/badge/ProviderBadge";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton/IconToggleButton";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import {
  getSelectionOptions,
  SelectionActionType,
} from "@/shared/constants/options/dropdown/ui/selectionDropdown.options";
import { PiSelectionBold } from "react-icons/pi";
import { getInitials } from "@/shared/utils/string/getInitials";

const getStatusLabel = (status?: AppUserStatus): string => {
  const labels: Record<AppUserStatus, string> = {
    active: "Ativo",
    inactive: "Inativo",
    awaiting_approval: "Pendente",
  };
  return labels[status ?? "active"] ?? "Ativo";
};

const getStatusClass = (status?: string): string => {
  const classes: Record<string, string> = {
    active: styles.statusActive,
    inactive: styles.statusInactive,
    awaiting_approval: styles.statusPending,
  };
  return classes[status ?? "active"] ?? styles.statusActive;
};

type UserActionType = "edit" | "delete" | "select";

interface ActionsHandlers {
  onEdit?: (user: AppUser) => void;
  onDelete?: (user: AppUser) => void;
  deletingId?: string | null;
  // deletingIds — remoção em massa (loader inline nas rows afetadas)
  deletingIds?: Set<string>;
  isTabletDown?: boolean;
  // Seleção
  selectionMode?: boolean;
  onEnterSelectionMode?: () => void;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onClearSelection?:     () => void;
  // Select-all (página atual)
  onTogglePageSelection?: () => void;
  isPageFullySelected?: boolean;
  hasSelection?: boolean;
  onExitSelectionMode?: () => void;
}

export const getManageUsersColumnVisibility = ({
  isTabletDown,
  isMobileLargeDown,
}: {
  isTabletDown: boolean;
  isMobileLargeDown: boolean;
}): GridColumnVisibilityModel => ({
  providers: !isTabletDown,
  createdAt: !isTabletDown,
  email: !isMobileLargeDown,
  role: !isMobileLargeDown,
});

export const getManageUsersColumns = (
  actions?: ActionsHandlers,
): GridColDef<AppUser>[] => {
  const isTabletDown = actions?.isTabletDown ?? false;
  const selectionMode = actions?.selectionMode ?? false;
  const selectedIds = actions?.selectedIds ?? new Set<string>();
  const deletingIds = actions?.deletingIds ?? new Set<string>();
  const isPageFullySelected = actions?.isPageFullySelected ?? false;
  const hasSelection = actions?.hasSelection ?? false;

  // Resolve se uma row está sendo removida — individual ou em massa
  const isRowDeleting = (id: string) =>
    actions?.deletingId === id || deletingIds.has(id);

  // Opções do dropdown de linha — inclui "Selecionar" somente fora do modo de seleção
  const userRowActions: ActionDropdownOption<UserActionType>[] = [
    ...(!selectionMode
      ? [
          {
            label: "Selecionar",
            value: "select" as UserActionType,
            icon: PiSelectionBold,
            variant: "default" as const,
          },
        ]
      : []),
    { label: "Editar", value: "edit", icon: LuPencilLine, variant: "default" },
    { label: "Remover", value: "delete", icon: LuTrash2, variant: "danger" },
  ];

  // Opções do header de seleção vindas das constantes globais
  const selectionHeaderOptions = getSelectionOptions({
    deselectAll: isPageFullySelected,
    clearSelection: hasSelection,
    includeExit: true,
  });

  const handleSelectionHeaderAction = (value: SelectionActionType) => {
    if (value === "select_all" || value === "deselect_all")
      actions?.onTogglePageSelection?.();
    if (value === "clear_selection") actions?.onClearSelection?.();
    if (value === "exit_selection") actions?.onExitSelectionMode?.();
  };

  // Coluna de seleção — incluída no array somente quando selectionMode está ativo,
  // evitando que o MUI renderize header/células com width 0 quando inativa.
  const selectionColumn: GridColDef<AppUser> = {
    field: "selection",
    headerName: "",
    minWidth: 58,
    maxWidth: 80,
    flex: 1,
    sortable: false,
    filterable: false,
    disableExport: true,
    disableColumnMenu: true,
    // Header: checkbox de select-all da página + dropdown com opções globais de seleção
    renderHeader: () => (
      <div className={styles.selectionHeader}>
        <DefaultCheckbox
          checked={isPageFullySelected}
          onChange={() => actions?.onTogglePageSelection?.()}
          size={18}
          ariaLabel="Selecionar todos da página"
        />
        <ActionDropdown
          actions={selectionHeaderOptions}
          onSelect={handleSelectionHeaderAction}
          buttonVariant="outline"
          buttonScheme="neutral"
          icon={LuEllipsisVertical}
          iconSize={16}
          ariaLabel="Opções de seleção"
          dropdownMaxWidth={220}
          toggleDropdownStyle={{
            minWidth: 28,
            minHeight: 28,
          }}
        />
      </div>
    ),
    renderCell: (params: GridRenderCellParams<AppUser>) => {
      const row = params.row;
      const isChecked = selectedIds.has(row.id);

      return (
        <div className={styles.selectionCell}>
          <DefaultCheckbox
            checked={isChecked}
            onChange={() => actions?.onToggleSelect?.(row.id)}
            size={18}
            ariaLabel={`Selecionar ${row.name}`}
          />
        </div>
      );
    },
  };

  const actionsColumn: GridColDef<AppUser> = {
    field: "actions",
    headerName: "",
    flex: 0,
    // No selectionMode a coluna colapsa: sem espaço, sem header, sem célula visível
    width: selectionMode ? 0 : isTabletDown ? 64 : 116,
    minWidth: selectionMode ? 0 : undefined,
    sortable: false,
    filterable: false,
    disableExport: true,
    renderCell: (params: GridRenderCellParams<AppUser>) => {
      // Não renderiza nada no modo de seleção
      if (selectionMode) return null;

      const row = params.row;
      const isDeleting = isRowDeleting(row.id);

      if (isTabletDown) {
        return (
          <div
            className={clsx(styles.customCell, styles.actionsCellCompact)}
            role="group"
            aria-label={`Ações ${row.name}`}
          >
            {isDeleting ? (
              <BaseLoader color={"#515866"} size={18} />
            ) : (
              <ActionDropdown
                actions={userRowActions}
                onSelect={(value) => {
                  if (value === "select") actions?.onEnterSelectionMode?.();
                  if (value === "edit") actions?.onEdit?.(row);
                  if (value === "delete") actions?.onDelete?.(row);
                }}
                buttonVariant="outline"
                buttonScheme="neutral"
                icon={LuEllipsisVertical}
                iconSize={18}
                ariaLabel={`Ações de ${row.name}`}
                dropdownMaxWidth={160}
                disabled={isDeleting}
              />
            )}
          </div>
        );
      }

      return (
        <div
          className={clsx(styles.customCell, isDeleting && styles.rowDeleting)}
          role="group"
          aria-label={`Ações ${row.name}`}
        >
          <IconToggleButton
            icon={LuPencilLine}
            iconSize={16}
            ariaLabel={`Editar ${row.name}`}
            variant="ghost"
            scheme="neutral"
            disabled={isDeleting}
            onClick={() => actions?.onEdit?.(row)}
          />
          <IconToggleButton
            icon={LuTrash2}
            iconSize={16}
            ariaLabel={`Remover ${row.name}`}
            variant="ghost"
            scheme="neutral"
            isLoading={isDeleting}
            onClick={() => actions?.onDelete?.(row)}
          />
        </div>
      );
    },
  };

  return [
    // Coluna de seleção incluída condicionalmente — MUI não suporta width:0 corretamente
    ...(selectionMode ? [selectionColumn] : []),
    {
      field: "name",
      headerName: "Usuário",
      flex: 2,
      minWidth: isTabletDown ? 160 : 200,
      renderCell: (params: GridRenderCellParams<AppUser, string>) => {
        const row = params.row;
        const isDeleting = actions?.deletingId === row.id;

        return (
          <div
            className={clsx(
              styles.customCell,
              isDeleting && styles.rowDeleting,
              isTabletDown && styles.mobileRow,
            )}
            role="group"
            aria-label="usuário"
          >
            <div
              className={clsx(
                styles.avatarWrap,
                isTabletDown && styles.avatarWrapSm,
              )}
            >
              {row.avatar ? (
                <img
                  src={row.avatar}
                  alt={row.name}
                  className={styles.avatar}
                />
              ) : (
                <div className={styles.avatarPlaceholder}>
                  {getInitials(row.name)}
                </div>
              )}
            </div>

            <div className={styles.userInfo}>
              <div className={styles.userName} title={row.name}>
                {row.name}
              </div>
              <div className={styles.userUsername} title={row.username}>
                @{row.username}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      field: "role",
      headerName: "Cargo",
      flex: 1,
      minWidth: 110,
      renderCell: (params: GridRenderCellParams<AppUser, string>) => {
        const isDeleting = actions?.deletingId === params.row.id;
        return (
          <div
            className={clsx(
              styles.customCell,
              isDeleting && styles.rowDeleting,
              isTabletDown && styles.mobileRow,
            )}
          >
            <span
              className={clsx(
                styles.roleChip,
                isTabletDown && styles.roleChipSm,
              )}
            >
              {ROLE_LABELS[params.value as keyof typeof ROLE_LABELS] ??
                params.value}
            </span>
          </div>
        );
      },
    },
    {
      field: "email",
      headerName: "Email",
      flex: 2,
      minWidth: 150,
      renderCell: (params: GridRenderCellParams<AppUser, string>) => {
        const isDeleting = actions?.deletingId === params.row.id;
        return (
          <div
            className={clsx(
              styles.customCell,
              isDeleting && styles.rowDeleting,
              isTabletDown && styles.mobileRow,
            )}
            title={params.value}
          >
            {params.value}
          </div>
        );
      },
    },
    {
      field: "providers",
      headerName: "Provedores",
      flex: 1,
      minWidth: 110,
      sortable: false,
      renderCell: (params: GridRenderCellParams<AppUser, ProviderId[]>) => {
        const providers = params.value ?? [];
        const isDeleting = actions?.deletingId === params.row.id;
        return (
          <div
            className={clsx(
              styles.customCell,
              styles.providersCell,
              isDeleting && styles.rowDeleting,
              isTabletDown && styles.mobileRow,
            )}
          >
            {providers.length > 0 ? (
              providers.map((p) => (
                <ProviderBadge
                  key={p}
                  provider={p}
                  showLabel={false}
                  iconSize={20}
                  variant="plain"
                />
              ))
            ) : (
              <span className={styles.emptyMeta}>—</span>
            )}
          </div>
        );
      },
    },
    {
      field: "createdAt",
      headerName: "Criado em",
      flex: 1,
      minWidth: 110,
      sortable: true,
      renderCell: (params: GridRenderCellParams<AppUser, string>) => {
        const isDeleting = actions?.deletingId === params.row.id;
        return (
          <div
            className={clsx(
              styles.customCell,
              isDeleting && styles.rowDeleting,
              isTabletDown && styles.mobileRow,
            )}
          >
            <span className={styles.dateLabel}>
              {params.value ? formatMessageTime(params.value) : "—"}
            </span>
          </div>
        );
      },
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      minWidth: isTabletDown ? 90 : 110,
      renderCell: (params: GridRenderCellParams<AppUser, string>) => {
        const isDeleting = actions?.deletingId === params.row.id;
        return (
          <div
            className={clsx(
              styles.customCell,
              isDeleting && styles.rowDeleting,
              isTabletDown && styles.mobileRow,
            )}
          >
            <span
              className={clsx(
                styles.statusBadge,
                getStatusClass(params.value),
                isTabletDown && styles.statusBadgeSm,
              )}
            >
              {getStatusLabel(params.value as AppUserStatus)}
            </span>
          </div>
        );
      },
    },
    ...(!selectionMode ? [actionsColumn] : []),
  ];
};
