import React, { useMemo, useState } from "react";
import { LuEllipsisVertical, LuFilterX, LuGrid2X2, LuList, LuListFilter, LuRefreshCw, LuSearchX } from "react-icons/lu";
import LoadingState from "@/shared/components/feedback/loader/LoadingState";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import Button from "@/shared/components/controls/toggle/button/Button";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import TablePagination from "@/shared/components/navigation/pagination/TablePagination";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import type { ActionDropdownOption, SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { ViewToggleOption, RenderViewType } from "@/shared/types/controls/view.types";
import type { StorageFileItem, StorageGroupUsage, StorageListItem } from "@/features/admin/types/adminOperations.types";
import { useStorageFilesTable } from "@/features/admin/pages/files/AdminFilesOverviewPage/hooks/useStorageFilesTable";
import { FILES_PAGE_SIZE, KIND_OPTIONS, SORT_OPTIONS, STATUS_OPTIONS } from "@/features/admin/helpers/fileDisplay";
import FileActionsMenu from "@/features/admin/components/_storage/FileActionsMenu/FileActionsMenu";
import FileCollection from "@/features/admin/components/_storage/FileCollection/FileCollection";
import FileSelectionBar from "@/features/admin/components/_storage/FileSelectionBar/FileSelectionBar";
import styles from "./FilesTableCard.module.scss";

const VIEW_OPTIONS: ViewToggleOption<RenderViewType>[] = [
  { value: "grid", icon: LuGrid2X2, ariaLabel: "Visualizar em grade" },
  { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
];

type MoreAction = "refresh" | "clear_filters";

const MORE_ACTIONS: ActionDropdownOption<MoreAction>[] = [
  { label: "Atualizar lista", value: "refresh", icon: LuRefreshCw },
  { label: "Limpar filtros", value: "clear_filters", icon: LuFilterX },
];

interface FilesTableCardProps {
  groups: StorageGroupUsage[];
  onOpenFile: (file: StorageFileItem) => void;
  onDownloadFiles: (files: StorageFileItem[]) => void;
  onDeleteFiles: (files: StorageFileItem[], opts?: { onDone?: () => void }) => void;
}

const FilesTableCard: React.FC<FilesTableCardProps> = ({ groups, onOpenFile, onDownloadFiles, onDeleteFiles }) => {
  const { isTabletSmallDown } = useResponsive();
  const table = useStorageFilesTable();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { data, isLoading, isError, isFetching, refetch } = table.query;

  const groupOptions = useMemo<SelectDropdownOption<string>[]>(() => groups.map((group) => ({ value: group.key, label: group.label })), [groups]);

  const handleDelete = (files: StorageFileItem[]) => onDeleteFiles(files, { onDone: table.clearSelection });

  const renderActions = (file: StorageListItem) => <FileActionsMenu file={file} onOpen={onOpenFile} onDownload={onDownloadFiles} onDelete={handleDelete} />;

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <div className={styles.titleGroup}>
          <h2 className={styles.title}>Arquivos</h2>
          {data && <span className={styles.count}>{data.total} arquivo(s)</span>}
        </div>

        <div className={styles.controls}>
          <SelectDropdown<NonNullable<typeof table.filters.kind>>
            options={KIND_OPTIONS}
            selected={table.filters.kind}
            onChange={(kind) => table.changeFilters({ kind })}
            placeholder="Tipo"
            showClearOption
            clearOptionLabel="Todos os tipos"
            variant="blue"
            dropdownMaxWidth={200}
            containerClassName={styles.select}
          />
          <SelectDropdown
            options={SORT_OPTIONS}
            selected={table.filters.sort ?? "recent"}
            onChange={(sort) => table.changeFilters({ sort })}
            variant="blue"
            dropdownMaxWidth={200}
            containerClassName={styles.select}
          />
          <ToggleGroup options={VIEW_OPTIONS} value={table.view} onChange={table.setView} variant="square" scheme="admin" />
          <Button
            variant="outline"
            scheme="neutral"
            size="md"
            radius="rounded"
            leftIcon={LuListFilter}
            iconOnly={isTabletSmallDown}
            onClick={() => setFiltersOpen((open) => !open)}
            aria-expanded={filtersOpen}
            aria-label="Filtros"
          >
            {isTabletSmallDown ? undefined : "Filtros"}
            {table.advancedFilterCount > 0 && <span className={styles.filterBadge}>{table.advancedFilterCount}</span>}
          </Button>
          <ActionDropdown
            actions={MORE_ACTIONS}
            onSelect={(action) => (action === "refresh" ? void refetch() : table.clearFilters())}
            icon={LuEllipsisVertical}
            iconSize={18}
            iconOnly
            showChevron={false}
            buttonVariant="outline"
            buttonScheme="neutral"
            ariaLabel="Mais ações"
            dropdownMaxWidth={200}
          />
        </div>
      </header>

      {filtersOpen && (
        <div className={styles.filtersRow}>
          <SelectDropdown
            options={STATUS_OPTIONS}
            selected={table.filters.status}
            onChange={(status) => table.changeFilters({ status })}
            placeholder="Status"
            showClearOption
            clearOptionLabel="Qualquer status"
            variant="blue"
            dropdownMaxWidth={200}
            containerClassName={styles.select}
          />
          <SelectDropdown
            options={groupOptions}
            selected={table.filters.group}
            onChange={(group) => table.changeFilters({ group })}
            placeholder="Origem"
            showClearOption
            clearOptionLabel="Todas as origens"
            variant="blue"
            dropdownMaxWidth={260}
            containerClassName={styles.select}
          />
        </div>
      )}

      <FileSelectionBar files={table.selectedFiles} onDownload={onDownloadFiles} onDelete={handleDelete} />

      {isError && <div className={styles.notice}>Não foi possível listar os arquivos.</div>}
      {isLoading && <LoadingState size="sm" icon={<LuList />} title="Carregando os arquivos" description="Aplicando os filtros e a ordenação escolhidos." />}

      {data && data.items.length === 0 && (
        <EmptyStateFallback icon={<LuSearchX />} size="small" title="Nenhum arquivo encontrado" description="Ajuste os filtros para ver outros arquivos." />
      )}

      {data && data.items.length > 0 && (
        <FileCollection
          files={data.items}
          view={table.view}
          selected={table.selected}
          allSelected={table.allSelected}
          onToggle={table.toggle}
          onTogglePage={table.togglePage}
          renderActions={renderActions}
          isBusy={isFetching}
        />
      )}

      {data && data.totalPages > 1 && (
        <TablePagination currentPage={data.page} totalPages={data.totalPages} totalItems={data.total} pageSize={FILES_PAGE_SIZE} onPageChange={table.setPage} disabled={isFetching} />
      )}
    </section>
  );
};

export default FilesTableCard;
