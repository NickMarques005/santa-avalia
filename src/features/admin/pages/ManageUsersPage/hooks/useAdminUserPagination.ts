import { useCallback, useEffect, useState } from "react";
import type { GridPaginationModel } from "@mui/x-data-grid";

interface UseAdminUserPaginationParams {
  // Dependências que resetam a página ao mudar
  resetDeps: unknown[];
  initialPageSize?: number;
}

export interface UseUserPaginationReturn {
  paginationModel: GridPaginationModel;
  handlePaginationModelChange: (model: GridPaginationModel) => void;
}

export function useAdminUserPagination({
  resetDeps,
  initialPageSize = 10,
}: UseAdminUserPaginationParams): UseUserPaginationReturn {
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: initialPageSize,
  });

  // Reset para página 0 sempre que filtros mudam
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