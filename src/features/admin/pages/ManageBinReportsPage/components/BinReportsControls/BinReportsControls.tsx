import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { LuArrowLeft, LuEllipsisVertical, LuRotateCcw, LuTrash2, LuX } from "react-icons/lu";
import { PiSelectionBold, PiSelectionSlashBold } from "react-icons/pi";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton/IconToggleButton";
import DefaultControlRow from "@/shared/components/composition/row/DefaultControlRow";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import FilterSheet, {
  FilterSheetSection,
  FilterSheetSelect,
  FilterSheetTrigger,
} from "@/shared/components/composition/control/FilterSheet";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import { CompleteAdminManageReportPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import {
  reportFormatFilterOptions,
  reportTypeFilterOptions,
  withAllLabel,
} from "@/features/reports/constants/reportListControls.constants";
import AdminSearchInput from "@/features/admin/components/AdminSearchInput";
import type { BinReportFiltersApi } from "../../hooks/useBinReportFilters";
import styles from "./BinReportsControls.module.scss";

type MoreAction = "select_reports" | "exit_selection";

interface BinReportsControlsProps {
  filters: BinReportFiltersApi;
  totalCount: number;
  onRestoreAll?: () => void;
  onEmptyBin?: () => void;
  isRestoreAllLoading?: boolean;
  isEmptyBinLoading?: boolean;
  // Seleção em lote
  selectionMode: boolean;
  selectionCount: number;
  isPageFullySelected: boolean;
  onEnterSelectionMode: () => void;
  onExitSelectionMode: () => void;
  onTogglePageSelection: () => void;
  onBulkRestore: () => void;
  onBulkDelete: () => void;
}

const BinReportsControls: React.FC<BinReportsControlsProps> = ({
  filters,
  totalCount,
  onRestoreAll,
  onEmptyBin,
  isRestoreAllLoading = false,
  isEmptyBinLoading = false,
  selectionMode,
  selectionCount,
  isPageFullySelected,
  onEnterSelectionMode,
  onExitSelectionMode,
  onTogglePageSelection,
  onBulkRestore,
  onBulkDelete,
}) => {
  const navigate = useNavigate();
  const { isTabletSmallDown, isMobileLargeDown } = useResponsive();
  const filterSheet = useSimpleToggle(false);

  const { searchControls, typeFilterControls, formatFilterControls, activeFilterCount, resetFilters } = filters;

  const moreActions = useMemo<ActionDropdownOption<MoreAction>[]>(
    () => [
      selectionMode
        ? { label: "Sair da seleção", value: "exit_selection", icon: PiSelectionSlashBold, variant: "danger" }
        : { label: "Selecionar relatórios", value: "select_reports", icon: PiSelectionBold, variant: "default" },
    ],
    [selectionMode],
  );

  const handleMoreSelect = (value: MoreAction) => {
    if (value === "select_reports") onEnterSelectionMode();
    if (value === "exit_selection") onExitSelectionMode();
  };

  const backButton = (
    <IconToggleButton
      icon={LuArrowLeft}
      iconSize={18}
      ariaLabel="Voltar para Gerenciar Relatórios"
      variant="outline"
      scheme="neutral"
      onClick={() => navigate(CompleteAdminManageReportPaths.ROOT)}
    />
  );

  // Com filtro ativo, totalCount é só o resultado; a lixeira pode ter itens.
  const hasItems = totalCount > 0 || filters.isFilterActive;
  const bulkButtons = (
    <>
      {onRestoreAll && hasItems && (
        <Button variant="filled" scheme="white" size="md" leftIcon={LuRotateCcw} loading={isRestoreAllLoading} onClick={onRestoreAll}>
          {isTabletSmallDown ? undefined : "Restaurar todos"}
        </Button>
      )}
      {onEmptyBin && hasItems && (
        <Button variant="filled" scheme="danger" size="md" leftIcon={LuTrash2} loading={isEmptyBinLoading} onClick={onEmptyBin}>
          {isTabletSmallDown ? undefined : "Esvaziar lixeira"}
        </Button>
      )}
      <ActionDropdown
        actions={moreActions}
        onSelect={handleMoreSelect}
        buttonVariant="outline"
        buttonScheme="neutral"
        icon={LuEllipsisVertical}
        iconSize={18}
        ariaLabel="Mais ações"
        dropdownMaxWidth={220}
        iconOnly
        showChevron={false}
      />
    </>
  );

  const selectionBar = selectionMode && (
    <div className={styles.selectionBar}>
      <DefaultCheckbox checked={isPageFullySelected} onChange={onTogglePageSelection} size={18} ariaLabel="Selecionar todos da página" />
      <span className={styles.selectionCount}>
        {selectionCount === 1 ? "1 selecionado" : `${selectionCount} selecionados`}
      </span>
      <div className={styles.selectionActions}>
        <Button variant="outline" scheme="admin" size="sm" leftIcon={LuRotateCcw} disabled={selectionCount === 0} onClick={onBulkRestore}>
          {isTabletSmallDown ? `(${selectionCount})` : `Restaurar (${selectionCount})`}
        </Button>
        <Button variant="outline" scheme="danger" size="sm" leftIcon={LuTrash2} disabled={selectionCount === 0} onClick={onBulkDelete}>
          {isTabletSmallDown ? `(${selectionCount})` : `Excluir definitivamente (${selectionCount})`}
        </Button>
        <IconToggleButton icon={LuX} iconSize={16} ariaLabel="Sair da seleção" variant="ghost" scheme="neutral" onClick={onExitSelectionMode} />
      </div>
    </div>
  );

  if (isMobileLargeDown) {
    return (
      <div className={styles.controlsSection}>
        <div className={styles.mobileTop}>
          {backButton}
          <AdminSearchInput value={searchControls.search} onChange={searchControls.onSearchChange} placeholder="Buscar na lixeira..." />
        </div>

        <div className={styles.mobileRow}>
          <FilterSheetTrigger onOpen={filterSheet.open} activeCount={activeFilterCount} />
          <div className={styles.mobileRowRight}>{bulkButtons}</div>
        </div>
        {selectionBar}

        <FilterSheet
          subject="Lixeira"
          open={filterSheet.isOpen}
          onClose={filterSheet.close}
          onReset={resetFilters}
          resetDisabled={activeFilterCount === 0}
        >
          <FilterSheetSection title="Tipo">
            <FilterSheetSelect options={withAllLabel(reportTypeFilterOptions)} selected={typeFilterControls.selected} onChange={typeFilterControls.onChange} />
          </FilterSheetSection>
          <FilterSheetSection title="Formato">
            <FilterSheetSelect options={withAllLabel(reportFormatFilterOptions)} selected={formatFilterControls.selected} onChange={formatFilterControls.onChange} />
          </FilterSheetSection>
        </FilterSheet>
      </div>
    );
  }

  return (
    <div className={styles.controlsSection}>
      <DefaultControlRow gap="1rem" className={styles.customRow}>
        <div className={styles.searchWrap}>
          {backButton}
          <AdminSearchInput value={searchControls.search} onChange={searchControls.onSearchChange} placeholder="Buscar por título, evento ou autor..." />
        </div>
        <div className={styles.toggleSection}>{bulkButtons}</div>
      </DefaultControlRow>

      <DefaultControlRow>
        <div className={styles.filtersRow}>
          <SelectDropdown options={reportTypeFilterOptions} selected={typeFilterControls.selected} onChange={withDefinedOnly(typeFilterControls.onChange)} placeholder="Tipo" size="md" variant="none" />
          <SelectDropdown options={reportFormatFilterOptions} selected={formatFilterControls.selected} onChange={withDefinedOnly(formatFilterControls.onChange)} placeholder="Formato" size="md" variant="none" />
          {activeFilterCount > 0 && (
            <Button variant="ghost" scheme="neutral" size="sm" onClick={resetFilters}>
              Limpar filtros
            </Button>
          )}
          <span className={styles.totalCount}>
            {totalCount} relatório{totalCount === 1 ? "" : "s"}
          </span>
        </div>
      </DefaultControlRow>

      {selectionBar}
    </div>
  );
};

export default BinReportsControls;
