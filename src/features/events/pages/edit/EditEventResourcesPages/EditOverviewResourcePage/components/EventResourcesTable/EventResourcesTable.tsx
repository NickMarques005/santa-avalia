import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbListSearch } from "react-icons/tb";
import { ResourceOverviewItem } from "@/features/events/types/edit/resource/resource-overview.types";
import styles from "./EventResourcesTable.module.scss";

interface EventResourcesTableProps {
  columns: GridColDef<ResourceOverviewItem>[];
  items: ResourceOverviewItem[];
  isFilterActive?: boolean;
  isLoading?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  height?: number | string;
}

const EventResourcesTable: React.FC<EventResourcesTableProps> = ({
  columns,
  items,
  isFilterActive = false,
  isLoading = false,
  paginationModel,
  onPaginationModelChange,
  height = "100%",
}) => (
  <MuiBaseTable<ResourceOverviewItem>
    columns={columns}
    rows={items}
    total={items.length}
    paginationMode="client"
    paginationModel={paginationModel}
    onPaginationModelChange={onPaginationModelChange}
    pageSizeOptions={[10, 25, 50]}
    loading={isLoading}
    className={styles.tableWrap}
    minHeight={500}
    height={height}
    maxHeight={740}
    loadingScheme="primary"
    styleOverrides={{ rowHoverBackground: "#fafafa" }}
    emptyFallback={
      <EmptyStateFallback
        title="Nenhum recurso encontrado"
        description={
          isFilterActive
            ? "Tente ajustar os filtros de busca."
            : "Nenhum recurso cadastrado neste evento ainda."
        }
        icon={<TbListSearch size={36} color="#cbd5e1" />}
        size="small"
        showCircularBackground
        centered
      />
    }
  />
);

export default EventResourcesTable;
