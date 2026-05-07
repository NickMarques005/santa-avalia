import {
  GridColDef,
  GridRenderCellParams,
  GridColumnVisibilityModel,
} from "@mui/x-data-grid";
import styles from "./BinUsersTableColumns.module.scss";
import { AppUser } from "@/shared/types/user/user.types";
import { ROLE_LABELS } from "@/shared/types/auth/userRole.types";
import { formatMessageTime } from "@/shared/utils/date/formatDate";
import { ProviderType } from "@/shared/types/auth/authProvider.types";
import clsx from "clsx";
import { LuRotateCcw, LuTrash2, LuEllipsisVertical } from "react-icons/lu";
import ProviderBadge from "@/shared/components/primitives/badge/ProviderBadge";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton/IconToggleButton";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";

type BinUserActionType = "restore" | "delete";

const binUserRowActions: ActionDropdownOption<BinUserActionType>[] = [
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

type ActionsHandlers = {
  onRestore?: (user: AppUser) => void;
  onPermanentDelete?: (user: AppUser) => void;
  deletingId?: string | null;
  restoringId?: string | null;
  isTabletDown?: boolean;
};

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

  return [
    {
      field: "name",
      headerName: "Usuário",
      flex: 2,
      minWidth: isTabletDown ? 160 : 200,
      renderCell: (params: GridRenderCellParams<AppUser, string>) => {
        const row = params.row;
        const isBusy =
          actions?.deletingId === row.id || actions?.restoringId === row.id;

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
                  {row.name?.charAt(0)?.toUpperCase()}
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
        const isBusy =
          actions?.deletingId === params.row.id ||
          actions?.restoringId === params.row.id;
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
        const isBusy =
          actions?.deletingId === params.row.id ||
          actions?.restoringId === params.row.id;
        return (
          <div
            className={clsx(
              styles.customCell,
              isBusy && styles.rowBusy,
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
      renderCell: (params: GridRenderCellParams<AppUser, ProviderType[]>) => {
        const providers = params.value ?? [];
        const isBusy =
          actions?.deletingId === params.row.id ||
          actions?.restoringId === params.row.id;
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
        const isBusy =
          actions?.deletingId === params.row.id ||
          actions?.restoringId === params.row.id;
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
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      minWidth: isTabletDown ? 90 : 110,
      renderCell: (params: GridRenderCellParams<AppUser, string>) => {
        const isBusy =
          actions?.deletingId === params.row.id ||
          actions?.restoringId === params.row.id;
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
                styles.statusBadge,
                styles.statusDeleted,
                isTabletDown && styles.statusBadgeSm,
              )}
            >
              Deletado
            </span>
          </div>
        );
      },
    },
    {
      field: "actions",
      headerName: "",
      flex: 0,
      width: isTabletDown ? 60 : 100,
      sortable: false,
      filterable: false,
      disableExport: true,
      renderCell: (params: GridRenderCellParams<AppUser>) => {
        const row = params.row;
        const isBusy =
          actions?.deletingId === row.id || actions?.restoringId === row.id;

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
                    if (value === "restore") actions?.onRestore?.(row);
                    if (value === "delete") actions?.onPermanentDelete?.(row);
                  }}
                  variant="toggle-icon-light"
                  icon={LuEllipsisVertical}
                  iconSize={18}
                  ariaLabel={`Ações de ${row.name}`}
                  dropdownMaxWidth={200}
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
              isLoading={actions?.restoringId === row.id}
              disabled={isBusy}
              onClick={() => actions?.onRestore?.(row)}
            />
            <IconToggleButton
              icon={LuTrash2}
              iconSize={16}
              ariaLabel={`Excluir permanentemente ${row.name}`}
              variant="ghost"
              scheme="neutral"
              isLoading={actions?.deletingId === row.id}
              disabled={isBusy}
              onClick={() => actions?.onPermanentDelete?.(row)}
            />
          </div>
        );
      },
    },
  ];
};
