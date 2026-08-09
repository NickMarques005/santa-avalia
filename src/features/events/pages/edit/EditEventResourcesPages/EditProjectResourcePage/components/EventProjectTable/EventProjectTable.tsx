import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbFolderSearch } from "react-icons/tb";
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import styles from "./EventProjectTable.module.scss";

interface EventProjectTableProps {
  columns: GridColDef<EditProjectItem>[];
  items: EditProjectItem[];
  isFilterActive?: boolean;
  isLoading?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  height?: number | string;
}

const EventProjectTable: React.FC<EventProjectTableProps> = ({
  columns,
  items,
  isFilterActive = false,
  isLoading = false,
  paginationModel,
  onPaginationModelChange,
  height = "100%",
}) => (
  <MuiBaseTable<EditProjectItem>
    columns={columns}
    rows={items}
    total={items.length}
    paginationMode="client"
    paginationModel={paginationModel}
    onPaginationModelChange={onPaginationModelChange}
    pageSizeOptions={[10, 25, 50]}
    loading={isLoading}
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
