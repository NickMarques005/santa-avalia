import { GridColDef } from "@mui/x-data-grid";
import { LuCalendar, LuFileText, LuFolder, LuTriangleAlert } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import MuiTableCellContent from "@/shared/mui/components/table/MuiTableCellContent/MuiTableCellContent";
import HoverManyInfoIconWrap from "@/shared/components/primitives/icon/HoverManyInfoIconWrap";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import TagBadge from "@/features/desktop/subfeatures/activities/tasks/components/common/TagBadge";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import {
  FormOverviewItem,
  isProjectFormItem,
} from "@/features/form/types/form.item.types";
import {
  FORM_STATUS_LABEL,
  FORM_STATUS_VARIANT,
  FORM_STATUS_ICON,
  FORM_TYPE_TAG_LABEL,
  FORM_TYPE_TAG_ICON,
  FORM_TYPE_TAG_COLOR,
} from "@/features/form/constants/formOverview.constants";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import styles from "./FormsOverviewTableColumns.module.scss";

export interface FormsOverviewColumnsHandlers {
  getActionsFor: (item: FormOverviewItem) => ActionDropdownOption[];
  onSelectAction?: (value: string, item: FormOverviewItem) => void;
  // Some quando os itens exibidos incluem pelo menos um form `type:"event"`
  // — single nunca pertence a um evento, então a coluna não faz sentido
  // quando a listagem em questão só tem forms individuais.
  includeEventColumn?: boolean;
  // Presente só no modo de seleção em lote
  selection?: FormsOverviewSelection;
}

// Seleção em lote da listagem (grade e tabela usam o mesmo contrato)
export interface FormsOverviewSelection {
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
  onTogglePage: () => void;
  isPageFullySelected: boolean;
  isPageSelectionDisabled: boolean;
  getDisabledReason: (item: FormOverviewItem) => string | undefined;
}

export const getFormsOverviewColumns = (
  handlers: FormsOverviewColumnsHandlers,
): GridColDef<FormOverviewItem>[] => {
  const columns: GridColDef<FormOverviewItem>[] = [
  {
    field: "title",
    headerName: "Formulário",
    flex: 1.8,
    minWidth: 240,
    sortable: false,
    renderCell: (params) => (
      <MuiTableCellContent>
        {params.row.formSnapshotUrl ? (
          <img
            src={params.row.formSnapshotUrl}
            alt=""
            className={styles.resourceImage}
          />
        ) : (
          <div className={styles.resourceFallback}>
            <LuFileText size={18} />
          </div>
        )}
        <div className={styles.resourceInfo}>
          <div className={styles.resourceNameRow}>
            <span className={styles.resourceName}>{params.row.title}</span>
            {!!params.row.attentionMessages?.length && (
              <HoverManyInfoIconWrap
                icon={LuTriangleAlert}
                scheme="warning"
                size="sm"
                title="Em atenção"
                messages={params.row.attentionMessages}
                ariaLabel={`${params.row.title} está em atenção`}
              />
            )}
          </div>
          {params.row.description && (
            <span className={styles.resourceDesc}>{params.row.description}</span>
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
      const label = FORM_STATUS_LABEL[params.row.status] ?? params.row.status;
      const variant = FORM_STATUS_VARIANT[params.row.status] ?? "neutral";
      const icon = FORM_STATUS_ICON[params.row.status];
      return (
        <MuiTableCellContent>
          <EventResourceStatusBadge label={label} variant={variant} icon={icon} />
        </MuiTableCellContent>
      );
    },
  },
  {
    field: "type",
    headerName: "Tipo",
    width: 150,
    sortable: false,
    renderCell: (params) => {
      const typeTag = isProjectFormItem(params.row) ? "event" : "single";
      return (
        <MuiTableCellContent>
          <TagBadge
            label={FORM_TYPE_TAG_LABEL[typeTag]}
            icon={FORM_TYPE_TAG_ICON[typeTag]}
            customColor={FORM_TYPE_TAG_COLOR[typeTag]}
          />
        </MuiTableCellContent>
      );
    },
  },
  {
    field: "owner",
    headerName: "Dono",
    width: 160,
    sortable: false,
    // Dono só faz sentido pra form `single` (individual) — `event` não tem
    // um único dono, é colaborativo entre membros do evento/projeto (RDN-3G).
    renderCell: (params) =>
      !isProjectFormItem(params.row) && params.row.createdBy ? (
        <MuiTableCellContent>
          <span className={styles.ownerCell}>
            {params.row.createdBy.avatar ? (
              <img
                src={params.row.createdBy.avatar}
                alt={params.row.createdBy.name}
                className={styles.ownerAvatar}
              />
            ) : (
              <span className={styles.ownerAvatarFallback}>
                <FaRegUser size={12} />
              </span>
            )}
            <span className={styles.ownerName}>
              {params.row.createdBy.name?.split(" ")[0]}
            </span>
          </span>
        </MuiTableCellContent>
      ) : (
        <MuiTableCellContent>
          <span className={styles.emptyCell}>—</span>
        </MuiTableCellContent>
      ),
  },
  {
    field: "eventName",
    headerName: "Evento",
    width: 170,
    sortable: false,
    renderCell: (params) =>
      isProjectFormItem(params.row) ? (
        <MuiTableCellContent>
          <span className={styles.projectText}>
            <LuFolder size={13} /> {params.row.eventName}
          </span>
        </MuiTableCellContent>
      ) : (
        <MuiTableCellContent>
          <span className={styles.emptyCell}>—</span>
        </MuiTableCellContent>
      ),
  },
  {
    field: "fieldCount",
    headerName: "Campos",
    width: 100,
    sortable: false,
    renderCell: (params) => (
      <MuiTableCellContent>
        <span className={styles.countText}>{params.row.fieldCount}</span>
      </MuiTableCellContent>
    ),
  },
  {
    field: "responsesCount",
    headerName: "Respostas",
    width: 110,
    sortable: false,
    renderCell: (params) => (
      <MuiTableCellContent>
        <span className={styles.countText}>{params.row.responsesCount ?? 0}</span>
      </MuiTableCellContent>
    ),
  },
  {
    field: "updatedAt",
    headerName: "Última atualização",
    width: 180,
    sortable: false,
    renderCell: (params) =>
      params.row.updatedAt ? (
        <MuiTableCellContent>
          <span className={styles.dateCell}>
            <LuCalendar size={13} /> {formatDateCompactLabel(params.row.updatedAt)}
          </span>
        </MuiTableCellContent>
      ) : (
        <MuiTableCellContent>
          <span className={styles.emptyCell}>—</span>
        </MuiTableCellContent>
      ),
  },
  {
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
          actions={handlers.getActionsFor(params.row)}
          onSelect={(value) => handlers.onSelectAction?.(value, params.row)}
          ariaLabel={`Ações de ${params.row.title}`}
        />
      </MuiTableCellContent>
    ),
  },
  ];

  const visibleColumns =
    handlers.includeEventColumn === false ? columns.filter((col) => col.field !== "eventName") : columns;

  const selection = handlers.selection;
  if (!selection) return visibleColumns;

  // Coluna de seleção só no modo de seleção em lote (ex.: desarquivar vários)
  const selectionColumn: GridColDef<FormOverviewItem> = {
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
          checked={selection.isPageFullySelected}
          disabled={selection.isPageSelectionDisabled}
          onChange={selection.onTogglePage}
          size={18}
          ariaLabel="Selecionar todos da página"
        />
      </div>
    ),
    renderCell: (params) => {
      const disabledReason = selection.getDisabledReason(params.row);
      return (
        // O clique no checkbox não abre o formulário (a linha abre ao clicar)
        <div className={styles.selectionCell} title={disabledReason} onClick={(event) => event.stopPropagation()}>
          <DefaultCheckbox
            checked={selection.selectedIds.has(params.row.id)}
            disabled={!!disabledReason}
            onChange={() => selection.onToggle(params.row.id)}
            size={18}
            ariaLabel={
              disabledReason
                ? `${params.row.title} não pode ser selecionado: ${disabledReason}`
                : `Selecionar ${params.row.title}`
            }
          />
        </div>
      );
    },
  };

  return [selectionColumn, ...visibleColumns];
};
