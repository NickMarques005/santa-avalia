import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { LuCalendar } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import MuiTableCellContent from "@/shared/mui/components/table/MuiTableCellContent/MuiTableCellContent";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import { ManageTemplatesOption } from "@/shared/constants/options/dropdown/templates/manageTemplatesDropdown.options";
import styles from "./DisciplineTemplateTableColumns.module.scss";
import DisciplineTemplateNameCell from "./components/DisciplineTemplateNameCell";
import { manageDisciplineTemplatesDropdownOptions } from "@/shared/constants/options/dropdown/templates/manageDisciplineTemplatesDropdown.options";

interface DisciplineTemplateColumnsHandlers {
  onMenuAction?: (
    value: ManageTemplatesOption,
    item: TemplateDiscipline,
  ) => void;
}

export const getDisciplineTemplateColumns = (
  handlers?: DisciplineTemplateColumnsHandlers,
): GridColDef<TemplateDiscipline>[] => {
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
          actions={manageDisciplineTemplatesDropdownOptions}
          onSelect={(value) =>
            handlers?.onMenuAction?.(value as ManageTemplatesOption, params.row)
          }
          ariaLabel={`Ações de ${params.row.name}`}
        />
      </MuiTableCellContent>
    ),
  };

  return [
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
      field: "category",
      headerName: "Categoria",
      width: 150,
      sortable: false,
      renderCell: (params) =>
        params.row.category ? (
          <MuiTableCellContent>
            <CustomBadge
              label={params.row.category}
              color="#52525b"
              bgColor="#f4f4f5"
              size="sm"
              className={styles.customBadge}
            />
          </MuiTableCellContent>
        ) : (
          <MuiTableCellContent>
            <span className={styles.emptyText}>—</span>
          </MuiTableCellContent>
        ),
    },
    {
      field: "isOfficial",
      headerName: "Origem",
      width: 130,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <CustomBadge
            label={params.row.isOfficial ? "Oficial" : "Comunidade"}
            color={params.row.isOfficial ? "#2563eb" : "#7125eb"}
            bgColor={params.row.isOfficial ? "#eff6ff" : "#f8efff"}
            size="sm"
            className={styles.customBadge}
          />
        </MuiTableCellContent>
      ),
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
};
