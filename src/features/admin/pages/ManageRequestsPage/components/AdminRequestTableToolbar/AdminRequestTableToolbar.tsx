import React from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import { LuRefreshCw, LuCheck, LuTrash2, LuSquare, LuSquareMinus } from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton/IconToggleButton";
import TablePagination from "@/shared/components/navigation/pagination/TablePagination";
import styles from "./AdminRequestTableToolbar.module.scss";

interface AdminRequestTableToolbarProps {
  paginationModel: GridPaginationModel;
  totalItems: number;
  onPaginationModelChange: (model: GridPaginationModel) => void;
  isLoading?: boolean;
  onRefresh?: () => void;
  leftActions?: React.ReactNode;
  // Seleção
  selectionMode?: boolean;
  selectionCount?: number;
  onEnterSelectionMode?: () => void;
  onExitSelectionMode?: () => void;
  onBatchApprove?: () => void;
  onBatchDelete?: () => void;
  isApprovingMany?: boolean;
  isDeletingMany?: boolean;
  // Ocultar bulk approve na aba answered/expired (só faz sentido em pending)
  showBatchApprove?: boolean;
}

const AdminRequestTableToolbar: React.FC<AdminRequestTableToolbarProps> = ({
  paginationModel,
  totalItems,
  onPaginationModelChange,
  isLoading = false,
  onRefresh,
  leftActions,
  selectionMode = false,
  selectionCount = 0,
  onEnterSelectionMode,
  onExitSelectionMode,
  onBatchApprove,
  onBatchDelete,
  isApprovingMany = false,
  isDeletingMany = false,
  showBatchApprove = true,
}) => {
  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / paginationModel.pageSize),
  );

  const isBatchBusy = isApprovingMany || isDeletingMany;
  const hasSelection = selectionCount > 0;

  const handleToggleSelection = () => {
    if (selectionMode) {
      onExitSelectionMode?.();
    } else {
      onEnterSelectionMode?.();
    }
  };

  return (
    <div className={styles.toolbar}>
      <div className={styles.left}>
        <IconToggleButton
          icon={selectionMode ? LuSquareMinus : LuSquare}
          iconSize={22}
          ariaLabel={selectionMode ? "Sair da seleção" : "Selecionar itens"}
          onClick={handleToggleSelection}
          variant={selectionMode ? "glass" : "ghost"}
          scheme={"neutral"}
          size="sm"
          disabled={isBatchBusy}
        />

        {onRefresh && (
          <IconToggleButton
            icon={LuRefreshCw}
            iconSize={18}
            ariaLabel="Atualizar lista"
            onClick={onRefresh}
            variant="ghost"
            scheme="neutral"
            size="sm"
            isLoading={isLoading}
            className={isLoading ? styles.spinning : undefined}
          />
        )}

        {selectionMode && hasSelection && (
          <>
            {showBatchApprove && (
              <IconToggleButton
                icon={LuCheck}
                iconSize={18}
                ariaLabel={`Aprovar ${selectionCount} solicitações`}
                onClick={onBatchApprove}
                variant="glass"
                scheme="success"
                size="sm"
                isLoading={isApprovingMany}
                disabled={isBatchBusy}
              />
            )}
            <IconToggleButton
              icon={LuTrash2}
              iconSize={18}
              ariaLabel={`Excluir ${selectionCount} solicitações`}
              onClick={onBatchDelete}
              variant="glass"
              scheme="danger"
              size="sm"
              isLoading={isDeletingMany}
              disabled={isBatchBusy}
            />
          </>
        )}

        {leftActions}
      </div>

      <div className={styles.right}>
        <TablePagination
          currentPage={paginationModel.page + 1}
          totalPages={totalPages}
          totalItems={totalItems}
          pageSize={paginationModel.pageSize}
          onPageChange={(page) =>
            onPaginationModelChange({ ...paginationModel, page: page - 1 })
          }
          disabled={isLoading}
        />
      </div>
    </div>
  );
};

export default AdminRequestTableToolbar;
