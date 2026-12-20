import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import MuiTableCellContent from "@/shared/mui/components/table/MuiTableCellContent/MuiTableCellContent";
import { KIND_ICON } from "@/features/events/constants/resourceKindVisuals";
import { ResourceOverviewItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./EventResourcesTableColumns.module.scss";
import {
  getResourceItemActions,
  handleResourceItemAction,
  ResourceItemActionHandlers,
} from "../../constants/resourceItem.actions";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";

interface EventResourcesColumnsHandlers extends ResourceItemActionHandlers {
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onTogglePageSelection?: () => void;
  isPageFullySelected?: boolean;
  // gate de editar/duplicar/excluir na linha (ver getResourceItemActions)
  canManageResources?: boolean;
  canManageForms?: boolean;
}

export const getEventResourcesColumns = (
  handlers?: EventResourcesColumnsHandlers,
): GridColDef<ResourceOverviewItem>[] => {
  const selectedIds = handlers?.selectedIds ?? new Set<string>();
  const isPageFullySelected = handlers?.isPageFullySelected ?? false;

  const selectionColumn: GridColDef<ResourceOverviewItem> = {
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
    renderCell: (params: GridRenderCellParams<ResourceOverviewItem>) => (
      <div className={styles.selectionCell}>
        <DefaultCheckbox
          checked={selectedIds.has(params.row.id)}
          onChange={() => handlers?.onToggleSelect?.(params.row.id)}
          size={18}
          ariaLabel={`Selecionar ${params.row.name}`}
          color={"#e81a1a"}
        />
      </div>
    ),
  };

  const actionsColumn: GridColDef<ResourceOverviewItem> = {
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
          actions={getResourceItemActions(
            params.row,
            !!handlers?.canManageResources,
            !!handlers?.canManageForms,
          )}
          onSelect={(value) =>
            handleResourceItemAction(value, params.row, handlers)
          }
          ariaLabel={`Ações de ${params.row.name}`}
        />
      </MuiTableCellContent>
    ),
  };

  return [
    selectionColumn,
    {
      field: "name",
      headerName: "Recurso",
      flex: 1.6,
      minWidth: 220,
      sortable: false,
      renderCell: (params) => {
        const Icon = KIND_ICON[params.row.kind];
        return (
          <MuiTableCellContent>
            {params.row.avatarUrl ? (
              <img
                src={params.row.avatarUrl}
                alt=""
                className={styles.resourceImage}
              />
            ) : (
              <div className={styles.resourceFallback}>
                <Icon size={18} />
              </div>
            )}
            <div className={styles.resourceInfo}>
              <span className={styles.resourceName}>{params.row.name}</span>
              {params.row.description && (
                <span className={styles.resourceDesc}>
                  {params.row.description}
                </span>
              )}
            </div>
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "typeLabel",
      headerName: "Tipo",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <span className={styles.pill}>{params.row.typeLabel}</span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "statusLabel",
      headerName: "Status",
      width: 160,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <EventResourceStatusBadge
            label={params.row.statusLabel}
            variant={params.row.statusVariant}
            icon={params.row.statusIcon}
          />
        </MuiTableCellContent>
      ),
    },
    {
      field: "infoText",
      headerName: "Informações",
      flex: 1,
      minWidth: 180,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <span className={styles.infoText}>{params.row.infoText}</span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "updatedAt",
      headerName: "Atualizado",
      width: 110,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <span className={styles.updatedText}>
            {formatRelativeTimeFromNow(params.row.updatedAt)}
          </span>
        </MuiTableCellContent>
      ),
    },
    actionsColumn,
  ];
};
