import {
  GridColDef,
  GridRenderCellParams,
  GridColumnVisibilityModel,
} from "@mui/x-data-grid";
import styles from "./BinUsersTableColumns.module.scss";
import { AppUser } from "@/features/user/types/user.types";
import { ROLE_LABELS } from "@/shared/types/auth/userRole.types";
import { formatMessageTime } from "@/shared/utils/date/formatDate";
import { ProviderId } from "@/shared/types/auth/authProvider.types";
import clsx from "clsx";
import { LuRotateCcw, LuTrash2, LuEllipsisVertical } from "react-icons/lu";
import { TbMailExclamation } from "react-icons/tb";
import HoverInfoIconWrap from "@/shared/components/primitives/icon/HoverInfoIconWrap";
import ProviderBadge from "@/shared/components/primitives/badge/ProviderBadge";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton/IconToggleButton";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import {
  getSelectionOptions,
  SelectionActionType,
} from "@/features/admin/constants/selectionDropdown.options";
import { PiSelectionBold } from "react-icons/pi";
import { getInitials } from "@/shared/utils/string/getInitials";
import { BinUser } from "@/features/admin/types/adminUser.types";

type BinUserActionType = "restore" | "delete" | "select";

interface ActionsHandlers {
  onRestore?: (user: AppUser) => void;
  onPermanentDelete?: (user: AppUser) => void;
  // Individual
  deletingId?: string | null;
  restoringId?: string | null;
  // Em massa
  deletingIds?: Set<string>;
  restoringIds?: Set<string>;
  isTabletDown?: boolean;
  // Seleção
  selectionMode?: boolean;
  onEnterSelectionMode?: () => void;
  onExitSelectionMode?: () => void;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onClearSelection?: () => void;
  // Select-all (página atual)
  onTogglePageSelection?: () => void;
  isPageFullySelected?: boolean;
  // Exibe "Limpar seleção" quando há qualquer id selecionado
  hasSelection?: boolean;
}

export const getBinUsersColumnVisibility = ({
  isTabletDown,
  isMobileLargeDown,
}: {
  isTabletDown: boolean;
  isMobileLargeDown: boolean;
}): GridColumnVisibilityModel => ({
  providers: !isTabletDown,
  deletedAt: !isTabletDown,
  email: !isMobileLargeDown,
  role: !isMobileLargeDown,
});

export const getBinUsersColumns = (
  actions?: ActionsHandlers,
): GridColDef<AppUser>[] => {
  const isTabletDown = actions?.isTabletDown ?? false;
  const selectionMode = actions?.selectionMode ?? false;
  const selectedIds = actions?.selectedIds ?? new Set<string>();
  const deletingIds = actions?.deletingIds ?? new Set<string>();
  const restoringIds = actions?.restoringIds ?? new Set<string>();
  const isPageFullySelected = actions?.isPageFullySelected ?? false;
  const hasSelection = actions?.hasSelection ?? false;

  // Resolve se uma row está ocupada — qualquer operação individual ou em massa
  const isRowBusy = (id: string) =>
    actions?.deletingId === id ||
    deletingIds.has(id) ||
    actions?.restoringId === id ||
    restoringIds.has(id);

  // Opções do dropdown de linha — inclui "Selecionar" somente fora do modo de seleção
  const binUserRowActions: ActionDropdownOption<BinUserActionType>[] = [
    ...(!selectionMode
      ? [
          {
            label: "Selecionar",
            value: "select" as BinUserActionType,
            icon: PiSelectionBold,
            variant: "default" as const,
          },
        ]
      : []),
    {
      label: "Restaurar",
      value: "restore",
      icon: LuRotateCcw,
      variant: "default",
    },
    {
      label: "Excluir permanentemente",
      value: "delete",
      icon: LuTrash2,
      variant: "danger",
    },
  ];

  // Opções do header de seleção — "Limpar seleção" aparece quando há qualquer item selecionado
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

  // Coluna de seleção — incluída no array somente quando selectionMode está ativo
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
          toggleDropdownStyle={{ minWidth: 28, minHeight: 28 }}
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
    width: selectionMode ? 0 : isTabletDown ? 60 : 100,
    minWidth: selectionMode ? 0 : undefined,
    sortable: false,
    filterable: false,
    disableExport: true,
    renderCell: (params: GridRenderCellParams<AppUser>) => {
      if (selectionMode) return null;

      const row = params.row;
      const isBusy = isRowBusy(row.id);

      if (isTabletDown) {
        return (
          <div
            className={clsx(styles.customCell, styles.actionsCellCompact)}
            role="group"
            aria-label={`Ações ${row.name}`}
          >
            {isBusy ? (
              <BaseLoader color={"#515866"} size={18} />
            ) : (
              <ActionDropdown
                actions={binUserRowActions}
                onSelect={(value) => {
                  if (value === "select") actions?.onEnterSelectionMode?.();
                  if (value === "restore") actions?.onRestore?.(row);
                  if (value === "delete") actions?.onPermanentDelete?.(row);
                }}
                buttonVariant="ghost"
                buttonScheme="neutral"
                icon={LuEllipsisVertical}
                iconSize={18}
                ariaLabel={`Ações de ${row.name}`}
                dropdownMaxWidth={240}
                disabled={isBusy}
              />
            )}
          </div>
        );
      }

      return (
        <div
          className={clsx(styles.customCell, isBusy && styles.rowBusy)}
          role="group"
          aria-label={`Ações ${row.name}`}
        >
          <IconToggleButton
            icon={LuRotateCcw}
            iconSize={16}
            ariaLabel={`Restaurar ${row.name}`}
            variant="ghost"
            scheme="neutral"
            isLoading={
              actions?.restoringId === row.id || restoringIds.has(row.id)
            }
            disabled={isBusy}
            onClick={() => actions?.onRestore?.(row)}
          />
          <IconToggleButton
            icon={LuTrash2}
            iconSize={16}
            ariaLabel={`Excluir permanentemente ${row.name}`}
            variant="ghost"
            scheme="neutral"
            isLoading={
              actions?.deletingId === row.id || deletingIds.has(row.id)
            }
            disabled={isBusy}
            onClick={() => actions?.onPermanentDelete?.(row)}
          />
        </div>
      );
    },
  };

  return [
    ...(selectionMode ? [selectionColumn] : []),
    {
      field: "name",
      headerName: "Usuário",
      flex: 2,
      minWidth: isTabletDown ? 160 : 200,
      renderCell: (params: GridRenderCellParams<AppUser, string>) => {
        const row = params.row;
        const isBusy = isRowBusy(row.id);

        return (
          <div
            className={clsx(
              styles.customCell,
              isBusy && styles.rowBusy,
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
        const isBusy = isRowBusy(params.row.id);
        return (
          <div
            className={clsx(
              styles.customCell,
              isBusy && styles.rowBusy,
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
        const row = params.row as BinUser;
        const isBusy = isRowBusy(row.id);
        const isEmailUnverified = row.isEmailVerified === false;
        return (
          <div
            className={clsx(
              styles.customCell,
              isBusy && styles.rowBusy,
              isTabletDown && styles.mobileRow,
            )}
          >
            <span className={styles.emailText} title={params.value}>
              {params.value}
            </span>
            {isEmailUnverified && (
              <HoverInfoIconWrap
                icon={TbMailExclamation}
                scheme="warning"
                size="sm"
                title="Email não verificado"
                description={`${row.name} ainda não confirmou o endereço de email cadastrado.`}
                ariaLabel={`Email de ${row.name} não verificado`}
                className={styles.emailVerifiedIcon}
              />
            )}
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
        const isBusy = isRowBusy(params.row.id);
        return (
          <div
            className={clsx(
              styles.customCell,
              styles.providersCell,
              isBusy && styles.rowBusy,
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
      field: "deletedAt",
      headerName: "Deletado em",
      flex: 1,
      minWidth: 110,
      sortable: true,
      renderCell: (params: GridRenderCellParams<AppUser, string>) => {
        const isBusy = isRowBusy(params.row.id);
        return (
          <div
            className={clsx(
              styles.customCell,
              isBusy && styles.rowBusy,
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
    ...(!selectionMode ? [actionsColumn] : []),
  ];
};
