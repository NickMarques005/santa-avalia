import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import MuiTableCellContent from "@/shared/mui/components/table/MuiTableCellContent/MuiTableCellContent";
import { LuCalendar, LuFileText } from "react-icons/lu";
import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import {
  getFormItemActions,
  handleFormItemAction,
  FormItemActionHandlers,
} from "../../constants/formItem.actions";
import {
  getFormStatusBadge,
  getFormTypeLabel,
} from "../../constants/formBadge.config";
import styles from "./EventFormTableColumns.module.scss";

interface EventFormColumnsHandlers extends FormItemActionHandlers {
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onTogglePageSelection?: () => void;
  isPageFullySelected?: boolean;
}

export const getEventFormColumns = (
  handlers?: EventFormColumnsHandlers,
): GridColDef<EditFormItem>[] => {
  const selectedIds = handlers?.selectedIds ?? new Set<string>();
  const isPageFullySelected = handlers?.isPageFullySelected ?? false;

  const selectionColumn: GridColDef<EditFormItem> = {
    field: "selection",
    headerName: "",
    minWidth: 52,
    maxWidth: 52,
    sortable: false,
    filterable: false,
    disableExport: true,
    disableColumnMenu: true,
    align: "center",
    headerAlign: "center",
    renderHeader: () => (
      <div className={styles.selectionHeader}>
        <DefaultCheckbox
          checked={isPageFullySelected}
          onChange={() => handlers?.onTogglePageSelection?.()}
          size={18}
          ariaLabel="Selecionar todos da página"
          color={"#e81a1a"}
        />
      </div>
    ),
    renderCell: (params: GridRenderCellParams<EditFormItem>) => (
      <div className={styles.selectionCell}>
        <DefaultCheckbox
          checked={selectedIds.has(params.row.id)}
          onChange={() => handlers?.onToggleSelect?.(params.row.id)}
          size={18}
          ariaLabel={`Selecionar ${params.row.title}`}
        />
      </div>
    ),
  };

  const actionsColumn: GridColDef<EditFormItem> = {
    field: "actions",
    headerName: "",
    width: 60,
    sortable: false,
    filterable: false,
    disableExport: true,
    disableColumnMenu: true,
    renderCell: (params) => (
      <MuiTableCellContent>
        <ActionDropdown
          iconOnly
          buttonVariant="ghost"
          buttonScheme="neutral"
          buttonSize="md"
          showChevron={false}
          actions={getFormItemActions(params.row)}
          onSelect={(value) =>
            handleFormItemAction(value, params.row, handlers)
          }
          ariaLabel={`Ações de ${params.row.title}`}
        />
      </MuiTableCellContent>
    ),
  };

  return [
    selectionColumn,
    {
      field: "title",
      headerName: "Formulário",
      flex: 1.6,
      minWidth: 220,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <div className={styles.resourceFallback}>
            <LuFileText size={18} />
          </div>
          <div className={styles.resourceInfo}>
            <span className={styles.resourceName}>{params.row.title}</span>
            {params.row.description && (
              <span className={styles.resourceDesc}>
                {params.row.description}
              </span>
            )}
          </div>
        </MuiTableCellContent>
      ),
    },
    {
      field: "status",
      headerName: "Status",
      width: 140,
      sortable: false,
      renderCell: (params) => {
        const badge = getFormStatusBadge(params.row.status);
        return (
          <MuiTableCellContent>
            <EventResourceStatusBadge
              label={badge.label}
              variant={badge.variant}
            />
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "type",
      headerName: "Tipo",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <span className={styles.typeBadge}>
            {getFormTypeLabel(params.row.type)}
          </span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "projectName",
      headerName: "Projeto",
      width: 180,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <span className={styles.projectText}>
            {params.row.projectName ?? "—"}
          </span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "fieldCount",
      headerName: "Campos",
      width: 110,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <span className={styles.fieldCountText}>{params.row.fieldCount}</span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "updatedAt",
      headerName: "Última atualização",
      width: 170,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          {params.row.updatedAt ? (
            <span className={styles.dateCell}>
              <LuCalendar size={13} />{" "}
              {formatDateCompactLabel(params.row.updatedAt)}
            </span>
          ) : (
            <span className={styles.dateCellEmpty}>—</span>
          )}
        </MuiTableCellContent>
      ),
    },
    actionsColumn,
  ];
};
