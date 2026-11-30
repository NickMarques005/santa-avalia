import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbFileSearch } from "react-icons/tb";
import { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import styles from "./EventFormTable.module.scss";

interface EventFormTableProps {
  columns: GridColDef<EditFormItem>[];
  items: EditFormItem[];
  total: number;
  isFilterActive?: boolean;
  isLoading?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  height?: number | string;
  onRowClick?: (row: EditFormItem) => void;
}

// paginationMode="server" — `items` já vem só com a página atual (busca real
// via useListEventForms), diferente de Disciplinas na Fase A (client-side).
const EventFormTable: React.FC<EventFormTableProps> = ({
  columns,
  items,
  total,
  isFilterActive = false,
  isLoading = false,
  paginationModel,
  onPaginationModelChange,
  height = "100%",
  onRowClick,
}) => (
  <MuiBaseTable<EditFormItem>
    columns={columns}
    rows={items}
    total={total}
    paginationMode="server"
    paginationModel={paginationModel}
    onPaginationModelChange={onPaginationModelChange}
    pageSizeOptions={[10, 24, 50]}
    loading={isLoading}
    onRowClick={onRowClick}
    className={styles.tableWrap}
    minHeight={480}
    height={height}
    maxHeight={740}
    loadingScheme="primary"
    styleOverrides={{ rowHoverBackground: "#fafafa" }}
    emptyFallback={
      <EmptyStateFallback
        title="Nenhum formulário encontrado"
        description={
          isFilterActive
            ? "Tente ajustar os filtros de busca."
            : "Nenhum formulário cadastrado neste evento ainda."
        }
        icon={<TbFileSearch size={36} color="#cbd5e1" />}
        size="small"
        showCircularBackground
        centered
      />
    }
  />
);

export default EventFormTable;
