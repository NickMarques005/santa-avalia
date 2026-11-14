import React, { useMemo } from "react";
import clsx from "clsx";
import { LuDownload, LuRadio, LuRefreshCw, LuX } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton/IconToggleButton";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import ActiveFilterPills from "@/shared/components/filter/ActiveFilterPills";
import type { ActiveFilterPill } from "@/shared/components/filter/ActiveFilterPills/types";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import FilterSheet, {
  FilterSheetSection,
  FilterSheetSelect,
  FilterSheetTrigger,
} from "@/shared/components/composition/control/FilterSheet";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import AdminSearchInput from "@/features/admin/components/AdminSearchInput";
import {
  ALL,
  LOG_CATEGORY_OPTIONS,
  LOG_LEVEL_OPTIONS,
} from "@/features/admin/pages/system/AdminSystemLogsPage/constants/adminLogs.options";
import {
  AUTO_REFRESH_MS,
  type AdminLogFiltersApi,
} from "@/features/admin/pages/system/AdminSystemLogsPage/hooks/useAdminLogFilters";
import styles from "./LogsControls.module.scss";

const ADMIN_CHECKBOX_COLOR = "#2563eb";
const PILL_COLORS = { background: "#dbeafe", color: "#1d4ed8" };
const REFRESH_SECONDS = AUTO_REFRESH_MS / 1000;

interface LogsControlsProps {
  filters: AdminLogFiltersApi;
  totalCount: number;
  // Seleção (só da página atual): baixar em CSV — os registros são somente leitura, não há exclusão.
  selectionCount: number;
  isPageFullySelected: boolean;
  onTogglePageSelection: () => void;
  onClearSelection: () => void;
  onDownloadSelected: () => void;
  isDownloading?: boolean;
  // Momento da última busca da lista (ms) e se há uma busca em andamento — mostrados no modo "Ao vivo".
  lastUpdatedAt: number;
  isRefreshing: boolean;
}

const LogsControls: React.FC<LogsControlsProps> = ({
  filters,
  totalCount,
  selectionCount,
  isPageFullySelected,
  onTogglePageSelection,
  onClearSelection,
  onDownloadSelected,
  isDownloading = false,
  lastUpdatedAt,
  isRefreshing,
}) => {
  const {
    searchControls,
    levelControls,
    categoryControls,
    autoRefresh,
    setAutoRefresh,
  } = filters;
  const { isMobileLargeDown } = useResponsive();
  const filterSheet = useSimpleToggle(false);

  // Um chip por filtro ativo, com "x" para remover.
  const activeFilters = useMemo<ActiveFilterPill[]>(() => {
    const attributes = [
      {
        id: "level",
        name: "Nível",
        options: LOG_LEVEL_OPTIONS,
        control: levelControls,
      },
      {
        id: "category",
        name: "Categoria",
        options: LOG_CATEGORY_OPTIONS,
        control: categoryControls,
      },
    ] as {
      id: string;
      name: string;
      options: { label: string; value: string }[];
      control: { selected: string; reset: () => void };
    }[];

    return attributes
      .filter(({ control }) => control.selected !== ALL)
      .map(({ id, name, options, control }) => ({
        id,
        label: `${name}: ${options.find((option) => option.value === control.selected)?.label ?? control.selected}`,
        onCancel: control.reset,
        ...PILL_COLORS,
      }));
  }, [levelControls, categoryControls]);

  const resetFilters = () => {
    levelControls.reset();
    categoryControls.reset();
  };

  const searchInput = (
    <AdminSearchInput
      value={searchControls.search}
      onChange={searchControls.onSearchChange}
      placeholder="Buscar por mensagem, ação, e-mail ou caminho..."
    />
  );

  // Liga/desliga a busca automática; ligado, o ícone pulsa para mostrar que a lista está sendo acompanhada.
  const liveToggle = (
    <Button
      variant="outline"
      scheme={autoRefresh ? "success" : "neutral"}
      size="md"
      radius="pill"
      leftIcon={LuRadio}
      className={clsx(styles.liveToggle, autoRefresh && styles.liveOn)}
      aria-pressed={autoRefresh}
      title={
        autoRefresh
          ? "Parar de atualizar sozinho"
          : `Atualizar a lista sozinha a cada ${REFRESH_SECONDS} s`
      }
      onClick={() => setAutoRefresh(!autoRefresh)}
    >
      {autoRefresh ? "Ao vivo" : "Ativar ao vivo"}
    </Button>
  );

  return (
    <div className={styles.controls}>
      {isMobileLargeDown ? (
        <>
          {searchInput}
          <div className={styles.mobileRow}>
            <FilterSheetTrigger
              onOpen={filterSheet.open}
              activeCount={activeFilters.length}
              scheme="admin"
            />
            {liveToggle}
          </div>
        </>
      ) : (
        <div className={styles.row}>
          <div className={styles.search}>{searchInput}</div>
          <SelectDropdown
            options={LOG_LEVEL_OPTIONS}
            selected={levelControls.selected}
            onChange={withDefinedOnly(levelControls.onChange)}
            size="md"
            variant="blue"
          />
          <SelectDropdown
            options={LOG_CATEGORY_OPTIONS}
            selected={categoryControls.selected}
            onChange={withDefinedOnly(categoryControls.onChange)}
            size="md"
            variant="blue"
          />
          {liveToggle}
        </div>
      )}

      <div className={styles.summaryRow}>
        <ActiveFilterPills filters={activeFilters} className={styles.pills} />
        <span className={styles.total}>
          {autoRefresh && lastUpdatedAt > 0 && (
            <span className={styles.updated}>
              <LuRefreshCw
                size={12}
                className={clsx(isRefreshing && styles.spinning)}
              />
              {isRefreshing
                ? "Atualizando…"
                : `Atualizado às ${new Date(lastUpdatedAt).toLocaleTimeString("pt-BR")} · a cada ${REFRESH_SECONDS} s`}
            </span>
          )}
          {totalCount} resultado{totalCount === 1 ? "" : "s"}
        </span>
      </div>

      {selectionCount > 0 && (
        <div className={styles.selectionBar}>
          <DefaultCheckbox
            checked={isPageFullySelected}
            onChange={onTogglePageSelection}
            color={ADMIN_CHECKBOX_COLOR}
            size={18}
            ariaLabel="Selecionar todos da página"
          />
          <span className={styles.selectionCount}>
            {selectionCount === 1
              ? "1 selecionado"
              : `${selectionCount} selecionados`}
          </span>
          <div className={styles.selectionActions}>
            <Button
              variant="outline"
              scheme="admin"
              size="sm"
              leftIcon={LuDownload}
              loading={isDownloading}
              onClick={onDownloadSelected}
            >
              Baixar
            </Button>
            <IconToggleButton
              icon={LuX}
              iconSize={16}
              ariaLabel="Limpar seleção"
              variant="ghost"
              scheme="neutral"
              onClick={onClearSelection}
            />
          </div>
        </div>
      )}

      {isMobileLargeDown && (
        <FilterSheet
          subject="Logs"
          scheme="admin"
          open={filterSheet.isOpen}
          onClose={filterSheet.close}
          onReset={resetFilters}
          resetDisabled={activeFilters.length === 0}
        >
          <FilterSheetSection title="Nível">
            <FilterSheetSelect
              options={LOG_LEVEL_OPTIONS}
              selected={levelControls.selected}
              onChange={withDefinedOnly(levelControls.onChange)}
            />
          </FilterSheetSection>
          <FilterSheetSection title="Categoria">
            <FilterSheetSelect
              options={LOG_CATEGORY_OPTIONS}
              selected={categoryControls.selected}
              onChange={withDefinedOnly(categoryControls.onChange)}
            />
          </FilterSheetSection>
        </FilterSheet>
      )}
    </div>
  );
};

export default LogsControls;
