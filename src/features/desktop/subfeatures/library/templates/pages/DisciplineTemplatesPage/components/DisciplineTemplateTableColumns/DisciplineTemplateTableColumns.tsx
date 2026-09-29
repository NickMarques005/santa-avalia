import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { LuCalendar } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import MuiTableCellContent from "@/shared/mui/components/table/MuiTableCellContent/MuiTableCellContent";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import { getTemplateVisibilityBadgeProps } from "@/features/templates/constants/templateVisibility.config";
import {
  canArchiveOrDeleteTemplate,
  canEditTemplate,
} from "@/features/templates/helpers/templatePermission.helper";
import styles from "./DisciplineTemplateTableColumns.module.scss";
import DisciplineTemplateNameCell from "./components/DisciplineTemplateNameCell";
import {
  ManageDisciplineTemplateOption,
  manageDisciplineTemplatesDropdownOptions,
} from "@/features/templates/constants/manageDisciplineTemplatesDropdown.options";

interface DisciplineTemplateColumnsHandlers {
  onMenuAction?: (
    value: ManageDisciplineTemplateOption,
    item: TemplateDiscipline,
  ) => void;
  // Usuário atual — gate por linha via templatePermission.helper.ts (owner
  // ou admin pra archive/delete; owner/admin/isEditableByOthers pra edit),
  // não mais um "canEditRows" único pra tabela inteira.
  currentUserId?: string | null;
  isAdmin?: boolean;
  // coluna de seleção só aparece com bulk-intent ativo (ver
  // TemplateSelectionContext) — nada de checkbox sempre visível.
  selectionMode?: boolean;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onTogglePageSelection?: () => void;
  isPageFullySelected?: boolean;
}

export const getDisciplineTemplateColumns = (
  handlers?: DisciplineTemplateColumnsHandlers,
): GridColDef<TemplateDiscipline>[] => {
  const selectedIds = handlers?.selectedIds ?? new Set<string>();
  const isPageFullySelected = handlers?.isPageFullySelected ?? false;
  const currentUserId = handlers?.currentUserId;
  const isAdmin = !!handlers?.isAdmin;

  const getRowActions = (template: TemplateDiscipline) => {
    const canEdit = canEditTemplate(template, currentUserId, isAdmin);
    const canArchiveOrDelete = canArchiveOrDeleteTemplate(
      template,
      currentUserId,
      isAdmin,
    );
    return manageDisciplineTemplatesDropdownOptions.filter((option) => {
      if (option.value === "edit") return canEdit;
      if (option.value === "archive" || option.value === "delete") {
        return canArchiveOrDelete;
      }
      return true;
    });
  };

  const selectionColumn: GridColDef<TemplateDiscipline> = {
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
    renderCell: (params: GridRenderCellParams<TemplateDiscipline>) => (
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

  const actionsColumn: GridColDef<TemplateDiscipline> = {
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
          actions={getRowActions(params.row)}
          onSelect={(value) =>
            handlers?.onMenuAction?.(
              value as ManageDisciplineTemplateOption,
              params.row,
            )
          }
          ariaLabel={`Ações de ${params.row.name}`}
        />
      </MuiTableCellContent>
    ),
  };

  const columns: GridColDef<TemplateDiscipline>[] = [
    {
      field: "name",
      headerName: "Disciplina",
      flex: 1.8,
      minWidth: 240,
      sortable: false,
      renderCell: (params: GridRenderCellParams<TemplateDiscipline>) => (
        <MuiTableCellContent>
          <DisciplineTemplateNameCell discipline={params.row} />
        </MuiTableCellContent>
      ),
    },
    {
      field: "visibility",
      headerName: "Origem",
      width: 150,
      sortable: false,
      renderCell: (params) => {
        const badge = getTemplateVisibilityBadgeProps(params.row.visibility);
        return (
          <MuiTableCellContent>
            <CustomBadge
              label={badge.label}
              color={badge.color}
              bgColor={badge.bgColor}
              size="sm"
              className={styles.customBadge}
            />
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "usageCount",
      headerName: "Usos",
      width: 110,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <span className={styles.usageText}>
            {params.row.usageCount} uso{params.row.usageCount === 1 ? "" : "s"}
          </span>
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
            <span className={styles.emptyText}>—</span>
          )}
        </MuiTableCellContent>
      ),
    },
    actionsColumn,
  ];

  return handlers?.selectionMode ? [selectionColumn, ...columns] : columns;
};
