import React, { useMemo } from "react";
import { LuDownload, LuRadio, LuX } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton/IconToggleButton";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import ActiveFilterPills from "@/shared/components/filter/ActiveFilterPills";
import type { ActiveFilterPill } from "@/shared/components/filter/ActiveFilterPills/types";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import AdminEventsSearchInput from "@/features/admin/pages/ManageEventsPage/components/AdminEventsSearchInput";
import {
  ALL,
  LOG_CATEGORY_OPTIONS,
  LOG_LEVEL_OPTIONS,
} from "../../constants/adminLogs.options";
import type { AdminLogFiltersApi } from "../../hooks/useAdminLogFilters";
import styles from "./LogsControls.module.scss";

const ADMIN_CHECKBOX_COLOR = "#2563eb";
const PILL_COLORS = { background: "#dbeafe", color: "#1d4ed8" };
const ADMIN_SWITCH_GRADIENT = "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)";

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
}) => {
  const { searchControls, levelControls, categoryControls, autoRefresh, setAutoRefresh } = filters;

  // Um chip por filtro ativo, com "x" para remover.
  const activeFilters = useMemo<ActiveFilterPill[]>(() => {
    const attributes = [
      { id: "level", name: "Nível", options: LOG_LEVEL_OPTIONS, control: levelControls },
      { id: "category", name: "Categoria", options: LOG_CATEGORY_OPTIONS, control: categoryControls },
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

  return (
    <div className={styles.controls}>
      <div className={styles.row}>
        <div className={styles.search}>
          <AdminEventsSearchInput
            value={searchControls.search}
            onChange={searchControls.onSearchChange}
            placeholder="Buscar por mensagem, ação, e-mail ou caminho..."
          />
        </div>
        <SelectDropdown options={LOG_LEVEL_OPTIONS} selected={levelControls.selected} onChange={withDefinedOnly(levelControls.onChange)} size="md" variant="blue" />
        <SelectDropdown options={LOG_CATEGORY_OPTIONS} selected={categoryControls.selected} onChange={withDefinedOnly(categoryControls.onChange)} size="md" variant="blue" />
        <div className={styles.live}>
          <MuiSwitchButton
            size="small"
            label="Atualizar sozinho"
            labelPlacement="start"
            checked={autoRefresh}
            onChange={(_, checked) => setAutoRefresh(checked)}
            activeGradient={ADMIN_SWITCH_GRADIENT}
          />
          {autoRefresh && (
            <span className={styles.liveChip}>
              <LuRadio size={13} />
              ao vivo
            </span>
          )}
        </div>
      </div>

      <div className={styles.summaryRow}>
        <ActiveFilterPills filters={activeFilters} className={styles.pills} />
        <span className={styles.total}>{totalCount} resultado{totalCount === 1 ? "" : "s"}</span>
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
          <span className={styles.selectionCount}>{selectionCount === 1 ? "1 selecionado" : `${selectionCount} selecionados`}</span>
          <div className={styles.selectionActions}>
            <Button variant="outline" scheme="admin" size="sm" leftIcon={LuDownload} loading={isDownloading} onClick={onDownloadSelected}>
              Baixar
            </Button>
            <IconToggleButton icon={LuX} iconSize={16} ariaLabel="Limpar seleção" variant="ghost" scheme="neutral" onClick={onClearSelection} />
          </div>
        </div>
      )}
    </div>
  );
};

export default LogsControls;
