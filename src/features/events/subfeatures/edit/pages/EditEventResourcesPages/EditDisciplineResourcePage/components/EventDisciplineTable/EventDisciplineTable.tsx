import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbBook2 } from "react-icons/tb";
import { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import styles from "./EventDisciplineTable.module.scss";

interface EventDisciplineTableProps {
  columns: GridColDef<EditDisciplineItem>[];
  items: EditDisciplineItem[];
  total: number;
  isFilterActive?: boolean;
  isLoading?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  height?: number | string;
  onRowClick?: (row: EditDisciplineItem) => void;
}

const EventDisciplineTable: React.FC<EventDisciplineTableProps> = ({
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
  <MuiBaseTable<EditDisciplineItem>
    columns={columns}
    rows={items}
    total={total}
    paginationMode="server"
    paginationModel={paginationModel}
    onPaginationModelChange={onPaginationModelChange}
    pageSizeOptions={[10, 25, 50]}
    loading={isLoading}
    onRowClick={onRowClick}
    className={styles.tableWrap}
    minHeight={480}
    height={height}
    maxHeight={"auto"}
    loadingScheme="primary"
    styleOverrides={{ rowHoverBackground: "#fafafa" }}
    emptyFallback={
      <EmptyStateFallback
        title="Nenhuma disciplina encontrada"
        description={
          isFilterActive
            ? "Tente ajustar os filtros de busca."
            : "Nenhuma disciplina cadastrada neste evento ainda."
        }
        icon={<TbBook2 size={36} color="#cbd5e1" />}
        size="small"
        showCircularBackground
        centered
      />
    }
  />
);

export default EventDisciplineTable;