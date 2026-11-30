import React from "react";
import { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbListSearch } from "react-icons/tb";
import { ResourceOverviewItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import styles from "./EventResourcesTable.module.scss";

interface EventResourcesTableProps {
  columns: GridColDef<ResourceOverviewItem>[];
  items: ResourceOverviewItem[];
  total: number;
  isFilterActive?: boolean;
  isLoading?: boolean;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  height?: number | string;
  onRowClick?: (row: ResourceOverviewItem) => void;
}

// paginationMode="server" — `items` já vem só com a página atual (busca real
// via useListEventResources), mock/paginação client-side eliminados.
const EventResourcesTable: React.FC<EventResourcesTableProps> = ({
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
  <MuiBaseTable<ResourceOverviewItem>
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
