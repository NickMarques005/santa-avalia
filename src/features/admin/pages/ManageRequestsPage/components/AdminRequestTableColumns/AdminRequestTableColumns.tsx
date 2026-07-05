import {
  GridColDef,
  GridColumnVisibilityModel,
  GridRenderCellParams,
} from "@mui/x-data-grid";
import styles from "./AdminRequestTableColumns.module.scss";
import {
  RequestData,
  RequestPriority,
  RequestStatus,
  RequestStatusFilterType,
  RequestType,
} from "@/shared/types/features/request/request.types";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import { IconType } from "react-icons";
import {
  LuMail,
  LuUserCog,
  LuCalendarDays,
  LuClipboardList,
  LuCheck,
  LuEllipsisVertical,
  LuUserCheck,
  LuTrash2,
  LuX,
} from "react-icons/lu";
import clsx from "clsx";
import { getInitials } from "@/shared/utils/string/getInitials";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton/IconToggleButton";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import {
  getSelectionOptions,
  SelectionActionType,
} from "@/shared/constants/options/dropdown/ui/selectionDropdown.options";

const TYPE_ICON_MAP: Record<RequestType, IconType> = {
  account_validation: LuMail,
  account_reactivation: LuUserCheck,
  role_change: LuUserCog,
  event_access: LuCalendarDays,
  project_evaluation: LuClipboardList,
};

const TYPE_LABEL_MAP: Record<RequestType, string> = {
  account_validation: "Validação de Conta",
  account_reactivation: "Reativação de Conta",
  role_change: "Mudança de Cargo",
  event_access: "Acesso a Evento",
  project_evaluation: "Avaliação de Projeto",
};

const PRIORITY_LABEL_MAP: Record<RequestPriority, string> = {
  urgent: "Urgente",
  high: "Alta",
  medium: "Média",
  low: "Baixa",
};

const getPriorityClass = (priority: RequestPriority): string => {
  const map: Record<RequestPriority, string> = {
    urgent: styles.priorityUrgent,
    high: styles.priorityHigh,
    medium: styles.priorityMedium,
    low: styles.priorityLow,
  };
  return map[priority] ?? "";
};

const getStatusIconCell = (status: RequestStatus) => {
  if (status === "approved") {
    return (
      <div
        className={clsx(styles.iconStatusWrapper, styles.iconStatusApproved)}
      >
        <LuCheck size={14} />
      </div>
    );
  }
  if (status === "rejected") {
    return (
      <div
        className={clsx(styles.iconStatusWrapper, styles.iconStatusRejected)}
      >
        <LuX size={14} />
      </div>
    );
  }
  return (
    <div className={clsx(styles.iconStatusWrapper, styles.iconStatusExpired)}>
      <LuX size={14} />
    </div>
  );
};

type ActionType = "approve" | "reject" | "delete";

interface ColumnsConfig {
  statusFilter: RequestStatusFilterType;
  isTabletDown: boolean;
  isMobileLargeDown: boolean;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onDelete: (id: string) => void;
  deletingId?: string | null;
  selectionMode?: boolean;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onTogglePageSelection?: () => void;
  isPageFullySelected?: boolean;
  hasSelection?: boolean;
  onClearSelection?: () => void;
  onExitSelectionMode?: () => void;
}

export const getAdminRequestColumnVisibility = ({
  isTabletDown,
  isMobileLargeDown,
}: {
  isTabletDown: boolean;
  isMobileLargeDown: boolean;
}): GridColumnVisibilityModel => ({
  type: !isTabletDown,
  priority: !isTabletDown,
  createdAt: !isTabletDown,
  reviewedAt: !isTabletDown,
  message: !isMobileLargeDown,
});

export const getAdminRequestColumns = ({
  statusFilter,
  isMobileLargeDown,
  isTabletDown,
  onApprove,
  onReject,
  onDelete,
  deletingId,
  selectionMode = false,
  selectedIds = new Set(),
  onToggleSelect,
  onTogglePageSelection,
  isPageFullySelected = false,
  hasSelection = false,
  onClearSelection,
  onExitSelectionMode,
}: ColumnsConfig): GridColDef<RequestData>[] => {
  const selectionHeaderOptions = getSelectionOptions({
    deselectAll: isPageFullySelected,
    clearSelection: hasSelection,
    includeExit: true,
  });

  const handleSelectionHeaderAction = (value: SelectionActionType) => {
    if (value === "select_all" || value === "deselect_all")
      onTogglePageSelection?.();
    if (value === "clear_selection") onClearSelection?.();
    if (value === "exit_selection") onExitSelectionMode?.();
  };

  const selectionColumn: GridColDef<RequestData> = {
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
          onChange={() => onTogglePageSelection?.()}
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
    renderCell: (params: GridRenderCellParams<RequestData>) => {
      const isChecked = selectedIds.has(params.row.id);
      return (
        <div className={styles.selectionCell}>
          <DefaultCheckbox
            checked={isChecked}
            onChange={() => onToggleSelect?.(params.row.id)}
            size={18}
            ariaLabel={`Selecionar solicitação de ${params.row.requester.name}`}
          />
        </div>
      );
    },
  };

  const pendingRowActions: ActionDropdownOption<ActionType>[] = [
    { label: "Aprovar", value: "approve", icon: LuCheck, variant: "default" },
    {
      label: "Rejeitar",
      value: "reject",
      icon: LuX,
      variant: "default",
      hasBottomDivider: true,
    },
    { label: "Excluir", value: "delete", icon: LuTrash2, variant: "danger" },
  ];

  const cleanupRowActions: ActionDropdownOption<ActionType>[] = [
    { label: "Excluir", value: "delete", icon: LuTrash2, variant: "danger" },
  ];

  const pendingActionsColumn: GridColDef<RequestData> = {
    field: "actions",
    headerName: "",
    width: 64,
    sortable: false,
    filterable: false,
    disableExport: true,
    disableColumnMenu: true,
    renderCell: (params: GridRenderCellParams<RequestData>) => {
      if (selectionMode) return null;
      const row = params.row;
      const isDeleting = deletingId === row.id;

      return (
        <div className={styles.cell}>
          <ActionDropdown
            actions={pendingRowActions}
            onSelect={(value) => {
              if (value === "approve") onApprove(row.id);
              if (value === "reject") onReject(row.id);
              if (value === "delete") onDelete(row.id);
            }}
            buttonVariant="outline"
            buttonScheme="neutral"
            icon={LuEllipsisVertical}
            iconSize={18}
            ariaLabel={`Ações de ${row.requester.name}`}
            dropdownMaxWidth={170}
            disabled={isDeleting}
          />
        </div>
      );
    },
  };

  const cleanupActionsColumn: GridColDef<RequestData> = {
    field: "actions",
    headerName: "",
    width: 64,
    sortable: false,
    filterable: false,
    disableExport: true,
    disableColumnMenu: true,
    renderCell: (params: GridRenderCellParams<RequestData>) => {
      if (selectionMode) return null;
      const row = params.row;
      const isDeleting = deletingId === row.id;

      if (isTabletDown) {
        return (
          <div className={styles.cell}>
            <ActionDropdown
              actions={cleanupRowActions}
              onSelect={(value) => {
                if (value === "delete") onDelete(row.id);
              }}
              buttonVariant="outline"
              buttonScheme="neutral"
              icon={LuEllipsisVertical}
              iconSize={16}
              ariaLabel={`Ações de ${row.requester.name}`}
              dropdownMaxWidth={140}
              disabled={isDeleting}
            />
          </div>
        );
      }

      return (
        <div className={styles.cell}>
          <IconToggleButton
            icon={LuTrash2}
            iconSize={16}
            ariaLabel={`Excluir solicitação de ${row.requester.name}`}
            variant="ghost"
            scheme="neutral"
            isLoading={isDeleting}
            onClick={() => onDelete(row.id)}
          />
        </div>
      );
    },
  };

  const statusIconColumn: GridColDef<RequestData> = {
    field: "status",
    headerName: "",
    width: 56,
    sortable: false,
    filterable: false,
    disableExport: true,
    disableColumnMenu: true,
    renderCell: (params: GridRenderCellParams<RequestData>) => (
      <div className={clsx(styles.cell, styles.cellCenter)}>
        {getStatusIconCell(params.row.status)}
      </div>
    ),
  };

  const requesterColumn: GridColDef<RequestData> = {
    field: "requester",
    headerName: isMobileLargeDown ? "" : "Solicitante",
    flex: 1,
    width: isMobileLargeDown ? 54 : undefined,
    minWidth: isMobileLargeDown ? 54 : isTabletDown ? 90 : 160,
    maxWidth: isMobileLargeDown ? 54 : 180,
    sortable: false,
    renderCell: (params: GridRenderCellParams<RequestData>) => {
      const { requester, priority } = params.row;
      return (
        <div className={styles.cell}>
          <div className={clsx(styles.avatar, getPriorityClass(priority))}>
            {requester.avatar ? (
              <img
                src={requester.avatar}
                alt={requester.name}
                className={styles.avatarImg}
              />
            ) : (
              <span>{getInitials(requester.name)}</span>
            )}
          </div>
          {!isMobileLargeDown && (
            <div className={styles.requesterInfo}>
              <span className={styles.requesterName} title={requester.name}>
                {requester.name}
              </span>
              <span className={styles.requesterEmail} title={requester.email}>
                {requester.email}
              </span>
            </div>
          )}
        </div>
      );
    },
  };

  const typeColumn: GridColDef<RequestData> = {
    field: "type",
    headerName: "Tipo",
    flex: 1,
    minWidth: 136,
    maxWidth: 180,
    sortable: false,
    renderCell: (params: GridRenderCellParams<RequestData>) => {
      const TypeIcon = TYPE_ICON_MAP[params.row.type];
      const label = TYPE_LABEL_MAP[params.row.type];

      if (!TypeIcon || !label) {
        return (
          <div className={styles.cell}>
            <span className={styles.typeBadge}>
              <LuClipboardList size={14} aria-hidden />
              <span>{params.row.type ?? "Desconhecido"}</span>
            </span>
          </div>
        );
      }

      return (
        <div className={styles.cell}>
          <span className={styles.typeBadge}>
            <TypeIcon size={15} aria-hidden />
            <span>{label}</span>
          </span>
        </div>
      );
    },
  };

  const contentColumn: GridColDef<RequestData> = {
    field: "title",
    headerName: "Solicitação",
    flex: 1,
    minWidth: 200,
    sortable: false,
    renderCell: (params: GridRenderCellParams<RequestData>) => {
      const { title, message } = params.row;
      if (isTabletDown) {
        return (
          <div className={styles.cell}>
            <div className={clsx(styles.contentWrap, styles.contentWrapColumn)}>
              <span className={styles.contentTitle} title={title}>
                {title}
              </span>
              <span className={styles.contentMessage} title={message}>
                {message}
              </span>
            </div>
          </div>
        );
      }
      return (
        <div className={styles.cell}>
          <div className={styles.contentWrap}>
            <span
              className={styles.contentInline}
              title={`${title} - ${message}`}
            >
              <span className={styles.contentTitleInline}>{title}</span>
              {" - "}
              <span className={styles.contentMessageInline}>{message}</span>
            </span>
          </div>
        </div>
      );
    },
  };

  const priorityColumn: GridColDef<RequestData> = {
    field: "priority",
    headerName: "Prioridade",
    width: 110,
    sortable: false,
    renderCell: (params: GridRenderCellParams<RequestData>) => {
      const priority = params.row.priority;
      return (
        <div className={clsx(styles.cell, styles.cellCenter)}>
          <span
            className={clsx(styles.priorityBadge, getPriorityClass(priority))}
          >
            {PRIORITY_LABEL_MAP[priority] ?? priority}
          </span>
        </div>
      );
    },
  };

  const timeColumn: GridColDef<RequestData> = {
    field: "createdAt",
    headerName: "Criado",
    width: 120,
    sortable: true,
    renderCell: (params: GridRenderCellParams<RequestData>) => (
      <div className={styles.cell}>
        <span className={styles.timeLabel}>
          {formatDistanceToNow(params.row.createdAt, {
            addSuffix: true,
            locale: ptBR,
          })}
        </span>
      </div>
    ),
  };

  const reviewedColumn: GridColDef<RequestData> = {
    field: "reviewedAt",
    headerName: "Respondido",
    width: 140,
    sortable: true,
    renderCell: (params: GridRenderCellParams<RequestData>) => (
      <div className={styles.cell}>
        <span className={styles.timeLabel}>
          {params.row.reviewedAt
            ? formatDistanceToNow(params.row.reviewedAt, {
                addSuffix: true,
                locale: ptBR,
              })
            : "—"}
        </span>
      </div>
    ),
  };

  const expiredAtColumn: GridColDef<RequestData> = {
    field: "expiresAt",
    headerName: "Expirou",
    width: 140,
    sortable: true,
    renderCell: (params: GridRenderCellParams<RequestData>) => (
      <div className={styles.cell}>
        <span className={styles.timeLabel}>
          {params.row.expiresAt
            ? formatDistanceToNow(params.row.expiresAt, {
                addSuffix: true,
                locale: ptBR,
              })
            : "—"}
        </span>
      </div>
    ),
  };

  if (statusFilter === "pending") {
    return [
      ...(selectionMode ? [selectionColumn] : []),
      requesterColumn,
      typeColumn,
      contentColumn,
      priorityColumn,
      timeColumn,
      ...(!selectionMode ? [pendingActionsColumn] : []),
    ];
  }

  if (statusFilter === "answered") {
    return [
      ...(selectionMode ? [selectionColumn] : []),
      statusIconColumn,
      requesterColumn,
      typeColumn,
      contentColumn,
      reviewedColumn,
      ...(!selectionMode ? [cleanupActionsColumn] : []),
    ];
  }

  return [
    ...(selectionMode ? [selectionColumn] : []),
    requesterColumn,
    typeColumn,
    contentColumn,
    priorityColumn,
    expiredAtColumn,
    ...(!selectionMode ? [cleanupActionsColumn] : []),
  ];
};
