import {
  GridColDef,
  GridRenderCellParams,
  GridColumnVisibilityModel,
} from "@mui/x-data-grid";
import styles from "./ManageUsersTableColumns.module.scss";
import { AppUser, AppUserStatus } from "@/shared/types/user/user.types";
import { ROLE_LABELS } from "@/shared/types/auth/userRole.types";
import { formatMessageTime } from "@/shared/utils/date/formatDate";
import { ProviderType } from "@/shared/types/auth/authProvider.types";
import clsx from "clsx";
import { LuPencilLine, LuTrash2, LuEllipsisVertical } from "react-icons/lu";
import ProviderBadge from "@/shared/components/primitives/badge/ProviderBadge";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton/IconToggleButton";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";

const getStatusLabel = (status?: AppUserStatus): string => {
  const labels: Record<AppUserStatus, string> = {
    active: "Ativo",
    inactive: "Inativo",
    awaiting_approval: "Aguardando Aprovação",
  };
  return labels[status ?? "active"] ?? "Ativo";
};

const getStatusClass = (status?: string): string => {
  const classes: Record<string, string> = {
    active: styles.statusActive,
    inactive: styles.statusInactive,
    pending: styles.statusPending,
  };
  return classes[status ?? "active"] ?? styles.statusActive;
};

type UserActionType = "edit" | "delete";

const userRowActions: ActionDropdownOption<UserActionType>[] = [
  { label: "Editar", value: "edit", icon: LuPencilLine, variant: "default" },
  { label: "Remover", value: "delete", icon: LuTrash2, variant: "danger" },
];

type ActionsHandlers = {
  onEdit?: (user: AppUser) => void;
  onDelete?: (user: AppUser) => void;
  deletingId?: string | null;
  isTabletDown?: boolean;
};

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

  return [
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
      renderCell: (params: GridRenderCellParams<AppUser, ProviderType[]>) => {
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
        const isDeleting = actions?.deletingId === row.id;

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
                    if (value === "edit") actions?.onEdit?.(row);
                    if (value === "delete") actions?.onDelete?.(row);
                  }}
                  variant="toggle-icon-light"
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
            className={clsx(
              styles.customCell,
              isDeleting && styles.rowDeleting,
              isTabletDown && styles.mobileRow,
            )}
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
            {
              <IconToggleButton
                icon={LuTrash2}
                iconSize={16}
                ariaLabel={`Remover ${row.name}`}
                variant="ghost"
                scheme="neutral"
                isLoading={isDeleting}
                onClick={() => actions?.onDelete?.(row)}
              />
            }
          </div>
        );
      },
    },
  ];
};
