import React, { useMemo, useState } from "react";
import clsx from "clsx";
import { LuHistory } from "react-icons/lu";
import type { GridPaginationModel } from "@mui/x-data-grid";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import DefaultBottomSheet from "@/shared/components/overlay/bottom-sheet/DefaultBottomSheet";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";
import type { AdminLogItem } from "@/features/admin/types/adminOperations.types";
import LogDetails from "@/features/admin/pages/system/AdminSystemLogsPage/components/LogDetails/LogDetails";
import { getLogsColumns, getLogsColumnVisibility } from "@/features/admin/pages/system/AdminSystemLogsPage/components/LogsTableColumns";
import styles from "./LogsTable.module.scss";

interface LogsTableProps {
  logs: AdminLogItem[];
  total: number;
  isLoading: boolean;
  hasFilters: boolean;
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  isPageFullySelected: boolean;
  onTogglePageSelection: () => void;
  pageSize: number;
  paginationModel: GridPaginationModel;
  onPaginationModelChange: (model: GridPaginationModel) => void;
}

// Lista de logs na MuiBaseTable; clicar na linha (ou no chevron) abre os detalhes num painel (flutuante ou bottom sheet no celular).
const LogsTable: React.FC<LogsTableProps> = ({
  logs,
  total,
  isLoading,
  hasFilters,
  selectedIds,
  onToggleSelect,
  isPageFullySelected,
  onTogglePageSelection,
  pageSize,
  paginationModel,
  onPaginationModelChange,
}) => {
  const { isLaptopDown, isTabletDown, isMobileLargeDown } = useResponsive();
  const [openId, setOpenId] = useState<string | null>(null);
  const { copy } = useCopyToClipboard();

  const openLog = logs.find((log) => log.id === openId);
  const closeDetails = () => setOpenId(null);
  const toggleDetails = (log: AdminLogItem) => setOpenId((current) => (current === log.id ? null : log.id));

  const columns = useMemo(
    () =>
      getLogsColumns({
        selectedIds,
        onToggleSelect,
        isPageFullySelected,
        onTogglePageSelection,
        openId,
        onToggleDetails: toggleDetails,
        onCopy: (log) => copy(log.message),
        compact: isTabletDown,
      }),
    [selectedIds, onToggleSelect, isPageFullySelected, onTogglePageSelection, openId, copy, isTabletDown],
  );

  const details = openLog && (
    <>
      <FloatingPanelHeader title="Detalhes do registro" titleId="log-details-title" onClose={closeDetails} />
      <FloatingPanelContent>
        <LogDetails log={openLog} />
      </FloatingPanelContent>
    </>
  );

  return (
    <>
      <MuiBaseTable<AdminLogItem>
        columns={columns}
        columnVisibilityModel={getLogsColumnVisibility({ isLaptopDown, isTabletDown })}
        rows={logs}
        total={total}
        paginationMode="server"
        paginationModel={paginationModel}
        onPaginationModelChange={onPaginationModelChange}
        pageSizeOptions={[pageSize]}
        // A barra colorida à esquerda indica o nível; a linha aberta ou selecionada fica destacada.
        getRowClassName={({ row }) =>
          clsx(styles[`level_${row.level}`], (row.id === openId || selectedIds.has(row.id)) && styles.rowHighlighted)
        }
        onRowClick={toggleDetails}
        rowHeight={isTabletDown ? 64 : 56}
        loading={isLoading}
        height="min(680px, 80vh)"
        minHeight={360}
        className={styles.tableWrapper}
        loadingScheme="admin"
        styleOverrides={{ rowHoverBackground: "#f8fafc" }}
        emptyFallback={
          <EmptyStateFallback
            icon={<LuHistory />}
            size="small"
            title="Nenhum registro encontrado"
            description={
              hasFilters
                ? "Nenhum registro bate com os filtros escolhidos."
                : "Ainda não há registros — erros e ações administrativas aparecem aqui."
            }
          />
        }
      />

      {isMobileLargeDown ? (
        <DefaultBottomSheet open={Boolean(openLog)} onClose={closeDetails} ariaLabel="Detalhes do registro" contentClassName={styles.sheetContent}>
          {details}
        </DefaultBottomSheet>
      ) : (
        <BaseFloatingPanel isOpen={Boolean(openLog)} onClose={closeDetails} size="md" ariaLabelledBy="log-details-title">
          {details}
        </BaseFloatingPanel>
      )}
    </>
  );
};

export default LogsTable;
