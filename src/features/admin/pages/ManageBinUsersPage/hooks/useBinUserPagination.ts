import { useCallback, useEffect, useState } from "react";
import type { GridPaginationModel } from "@mui/x-data-grid";

interface UseBinUserPaginationParams {
  resetDeps: unknown[];
  initialPageSize?: number;
}

export interface UseBinUserPaginationReturn {
  paginationModel: GridPaginationModel;
  handlePaginationModelChange: (model: GridPaginationModel) => void;
}

export function useBinUserPagination({
  resetDeps,
  initialPageSize = 10,
}: UseBinUserPaginationParams): UseBinUserPaginationReturn {
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: initialPageSize,
  });

  useEffect(() => {
    setPaginationModel((prev) => ({ ...prev, page: 0 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, resetDeps);

  const handlePaginationModelChange = useCallback(
    (model: GridPaginationModel) => setPaginationModel(model),
    [],
  );

  return { paginationModel, handlePaginationModelChange };
}
