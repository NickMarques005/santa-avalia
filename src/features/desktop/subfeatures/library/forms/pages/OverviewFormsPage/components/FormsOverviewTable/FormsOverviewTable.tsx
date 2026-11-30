import React, { useMemo, useState } from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import MuiBaseTable from "@/shared/mui/components/table/MuiBaseTable";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuClipboardX, LuSearchX } from "react-icons/lu";
import { FormOverviewItem, isProjectFormItem } from "@/features/form/types/form.item.types";
import { getFormsOverviewColumns, type FormsOverviewSelection } from "../FormsOverviewTableColumns";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import styles from "./FormsOverviewTable.module.scss";

// Tamanho de página alinhado ao lote de useMyFormsService (limit=12), pra
// que cada página não-carregada da tabela corresponda a um fetchNextPage
const PAGE_SIZE = 12;

interface FormsOverviewTableProps {
  items: FormOverviewItem[];
  isLoading?: boolean;
  isFilterActive?: boolean;
  emptyDescription?: string;
  onOpen?: (item: FormOverviewItem) => void;
  getActionsFor: (item: FormOverviewItem) => ActionDropdownOption[];
  onSelectAction?: (value: string, item: FormOverviewItem) => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  loadMore?: () => void;
  // Modo de seleção em lote (ex.: desarquivar vários)
  selection?: FormsOverviewSelection;
}

const FormsOverviewTable: React.FC<FormsOverviewTableProps> = ({
  items,
  isLoading = false,
  isFilterActive = false,
  emptyDescription = "Você ainda não criou nenhum formulário.",
  onOpen,
  getActionsFor,
  onSelectAction,
  hasMore = false,
  isLoadingMore = false,
  loadMore,
  selection,
}) => {
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: PAGE_SIZE,
  });

  // Single nunca pertence a um evento — a coluna "Evento" só faz sentido
  // quando a listagem atual (já filtrada) tem pelo menos um form de projeto.
  const includeEventColumn = useMemo(
    () => items.some(isProjectFormItem),
    [items],
  );

  const columns = useMemo(
    () =>
      getFormsOverviewColumns({ getActionsFor, onSelectAction, includeEventColumn, selection }),
    [getActionsFor, onSelectAction, includeEventColumn, selection],
  );

  const rows = useMemo(() => {
    const start = paginationModel.page * paginationModel.pageSize;
    return items.slice(start, start + paginationModel.pageSize);
  }, [items, paginationModel]);

  // `items` vem de uma query infinita (cursor), sem contagem total de
  // páginas — soma um "bônus" de uma página enquanto houver mais pra
  // buscar, só pra manter a seta de avançar habilitada até esgotar.
  const total = items.length + (hasMore ? paginationModel.pageSize : 0);

  const handlePaginationModelChange = (model: GridPaginationModel) => {
    setPaginationModel(model);
    const needed = model.page * model.pageSize + model.pageSize;
    if (needed > items.length && hasMore && !isLoadingMore) {
      loadMore?.();
    }
  };

  return (
    <MuiBaseTable<FormOverviewItem>
      columns={columns}
      rows={rows}
      total={total}
      paginationMode="server"
      paginationModel={paginationModel}
      onPaginationModelChange={handlePaginationModelChange}
      pageSizeOptions={[PAGE_SIZE]}
      loading={isLoading || isLoadingMore}
      onRowClick={onOpen}
      className={styles.tableWrap}
      minHeight={420}
      height={560}
      loadingScheme="primary"
      styleOverrides={{ rowHoverBackground: "#fafafa" }}
      emptyFallback={
        <EmptyStateFallback
          icon={isFilterActive ? <LuSearchX /> : <LuClipboardX />}
          title="Nenhum formulário encontrado."
          description={
            isFilterActive
              ? "Tente ajustar os filtros ou limpar a busca."
              : emptyDescription
          }
          size="small"
          variant="minimal"
        />
      }
    />
  );
};

export default FormsOverviewTable;
