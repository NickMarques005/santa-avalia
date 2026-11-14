import {
  GridColDef,
  GridColumnVisibilityModel,
  GridRenderCellParams,
} from "@mui/x-data-grid";
import {
  LuChevronRight,
  LuCopy,
  LuEllipsisVertical,
} from "react-icons/lu";
import { FaRobot, FaUser } from "react-icons/fa6";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import { formatLogWhen } from "@/features/admin/helpers/formatOps";
import type { AdminLogItem } from "@/features/admin/types/adminOperations.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import {
  LOG_CATEGORY_LABEL,
  LOG_LEVEL_CONFIG,
} from "@/features/admin/pages/system/AdminSystemLogsPage/constants/adminLogs.options";
import styles from "./LogsTableColumns.module.scss";

const ADMIN_CHECKBOX_COLOR = "#2563eb";

// A linha inteira abre os detalhes; checkbox e botões param o clique aqui para não abrir junto.
const stopRowClick = (event: React.MouseEvent) => event.stopPropagation();

const ROW_ACTIONS: ActionDropdownOption<"copy">[] = [
  { value: "copy", label: "Copiar mensagem", icon: LuCopy },
];

interface LogsColumnsOptions {
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  isPageFullySelected: boolean;
  onTogglePageSelection: () => void;
  openId: string | null;
  onToggleDetails: (log: AdminLogItem) => void;
  onCopy: (log: AdminLogItem) => void;
  // Telas menores: quando e nível saem das colunas e viram uma linha embaixo da mensagem.
  compact: boolean;
}

export const getLogsColumnVisibility = ({
  isLaptopDown,
  isTabletDown,
}: {
  isLaptopDown: boolean;
  isTabletDown: boolean;
}): GridColumnVisibilityModel => ({
  category: !isLaptopDown,
  actor: !isLaptopDown,
  when: !isTabletDown,
  level: !isTabletDown,
});

const renderLevelBadge = (log: AdminLogItem) => {
  const level = LOG_LEVEL_CONFIG[log.level];
  const LevelIcon = level.icon;
  return (
    <span
      className={styles.level}
      style={{
        color: level.color,
        background: level.bg,
        borderColor: level.border,
      }}
    >
      <LevelIcon size={13} />
      {level.label}
    </span>
  );
};

export const getLogsColumns = ({
  selectedIds,
  onToggleSelect,
  isPageFullySelected,
  onTogglePageSelection,
  openId,
  onToggleDetails,
  onCopy,
  compact,
}: LogsColumnsOptions): GridColDef<AdminLogItem>[] => [
  {
    field: "selection",
    headerName: "",
    width: 52,
    sortable: false,
    disableColumnMenu: true,
    renderHeader: () => (
      <div className={styles.centerCell}>
        <DefaultCheckbox
          checked={isPageFullySelected}
          onChange={onTogglePageSelection}
          color={ADMIN_CHECKBOX_COLOR}
          size={18}
          ariaLabel="Selecionar todos da página"
        />
      </div>
    ),
    renderCell: ({ row }: GridRenderCellParams<AdminLogItem>) => (
      <div className={styles.centerCell} onClick={stopRowClick}>
        <DefaultCheckbox
          checked={selectedIds.has(row.id)}
          onChange={() => onToggleSelect(row.id)}
          color={ADMIN_CHECKBOX_COLOR}
          size={18}
          ariaLabel="Selecionar registro"
        />
      </div>
    ),
  },
  {
    field: "when",
    headerName: "Quando",
    width: 130,
    sortable: false,
    renderCell: ({ row }: GridRenderCellParams<AdminLogItem>) => (
      <div className={styles.cell}>
        <span className={styles.when}>{formatLogWhen(row.createdAt)}</span>
      </div>
    ),
  },
  {
    field: "level",
    headerName: "Nível",
    width: 110,
    sortable: false,
    renderCell: ({ row }: GridRenderCellParams<AdminLogItem>) => (
      <div className={styles.cell}>{renderLevelBadge(row)}</div>
    ),
  },
  {
    field: "category",
    headerName: "Categoria",
    width: 150,
    sortable: false,
    renderCell: ({ row }: GridRenderCellParams<AdminLogItem>) => (
      <div className={styles.cell}>
        <span className={styles.category}>
          {LOG_CATEGORY_LABEL[row.category]}
        </span>
      </div>
    ),
  },
  {
    field: "message",
    headerName: "O que aconteceu",
    flex: 1,
    minWidth: compact ? 140 : 240,
    sortable: false,
    renderCell: ({ row }: GridRenderCellParams<AdminLogItem>) => {
      const suppressed = Number(
        (row.details as { suppressedBefore?: number } | undefined)
          ?.suppressedBefore ?? 0,
      );
      const level = LOG_LEVEL_CONFIG[row.level];
      return (
        <div className={styles.messageCell}>
          <span className={styles.messageLine}>
            {suppressed > 0 && (
              <span
                className={styles.repeat}
                title={`${suppressed} ocorrências iguais foram agrupadas antes deste registro`}
              >
                +{suppressed}
              </span>
            )}
            <span className={styles.messageContent} title={row.message}>
              {row.message}
            </span>
          </span>
          {compact && (
            <span className={styles.subLine}>
              <span style={{ color: level.color }}>{level.label}</span> ·{" "}
              {formatLogWhen(row.createdAt)}
            </span>
          )}
        </div>
      );
    },
  },
  {
    field: "actor",
    headerName: "Quem",
    width: 220,
    sortable: false,
    renderCell: ({ row }: GridRenderCellParams<AdminLogItem>) => (
      <div className={styles.cell}>
        <ProfileAvatar
          size={28}
          fallbackIcon={row.actor?.email ? FaUser : FaRobot}
          backgroundColor="#e0e4f4"
          iconColor="#6366f1"
        />
        <span className={styles.messageContent} title={row.actor?.email}>
          {row.actor?.email ?? "Sistema"}
        </span>
      </div>
    ),
  },
  {
    field: "actions",
    headerName: "",
    width: compact ? 92 : 100,
    sortable: false,
    disableColumnMenu: true,
    renderCell: ({ row }: GridRenderCellParams<AdminLogItem>) => (
      <div className={styles.actions} onClick={stopRowClick}>
        <ActionDropdown
          actions={ROW_ACTIONS}
          onSelect={() => onCopy(row)}
          buttonVariant="ghost"
          buttonScheme="neutral"
          buttonSize="sm"
          icon={LuEllipsisVertical}
          iconSize={16}
          ariaLabel="Ações do registro"
          dropdownMaxWidth={200}
          iconOnly
          showChevron={false}
        />
        <IconToggleButton
          icon={LuChevronRight}
          iconSize={16}
          ariaLabel={openId === row.id ? "Fechar detalhes" : "Ver detalhes"}
          active={openId === row.id}
          onClick={() => onToggleDetails(row)}
          variant="ghost"
          scheme="neutral"
          size="sm"
          radius="circle"
        />
      </div>
    ),
  },
];
