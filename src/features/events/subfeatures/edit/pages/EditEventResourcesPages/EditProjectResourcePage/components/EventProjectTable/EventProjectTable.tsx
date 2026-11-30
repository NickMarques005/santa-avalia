import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbFolderSearch } from "react-icons/tb";
import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import styles from "./EventProjectTable.module.scss";

interface EventProjectTableProps {
  columns: GridColDef<EditProjectItem>[];
  items: EditProjectItem[];
  total: number;
  isFilterActive?: boolean;
  isLoading?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  height?: number | string;
  onRowClick?: (row: EditProjectItem) => void;
}

// paginationMode="server" — `items` já vem só com a página atual (busca real
// via useListEventProjects), diferente de Disciplinas na Fase A (client-side).
const EventProjectTable: React.FC<EventProjectTableProps> = ({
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
  <MuiBaseTable<EditProjectItem>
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
        title="Nenhum projeto encontrado"
        description={
          isFilterActive
            ? "Tente ajustar os filtros de busca."
            : "Nenhum projeto cadastrado neste evento ainda."
        }
        icon={<TbFolderSearch size={36} color="#cbd5e1" />}
        size="small"
        showCircularBackground
        centered
      />
    }
  />
);

export default EventProjectTable;
