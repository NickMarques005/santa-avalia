import React from "react";
import { useNavigate } from "react-router-dom";
import { LuArrowLeft, LuRotateCcw, LuTrash2, LuX } from "react-icons/lu";
import { PiSelectionBold } from "react-icons/pi";
import { MdSort } from "react-icons/md";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton/IconToggleButton";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import EventsSearchInput from "@/features/events/components/EventsSearchInput";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { FormBinSort } from "@/features/form/types/formBin.types";
import type { FormBinBehavior } from "../../hooks/useFormBinBehavior";
import styles from "./FormBinControls.module.scss";

const SORT_OPTIONS: SelectDropdownOption<FormBinSort>[] = [
  { label: "Movidos recentemente", value: "recent" },
  { label: "Movidos há mais tempo", value: "oldest" },
  { label: "Expiram primeiro", value: "expiring" },
  { label: "Título (A–Z)", value: "title" },
];

interface FormBinControlsProps {
  backTo: string;
  backLabel: string;
  totalCount: number;
  filters: FormBinBehavior["filters"];
  selection: FormBinBehavior["selection"];
  onRestoreAll: () => void;
  onEmptyBin: () => void;
  onBulkRestore: () => void;
  onBulkDelete: () => void;
  isRestoreAllLoading?: boolean;
  isEmptyBinLoading?: boolean;
}

const FormBinControls: React.FC<FormBinControlsProps> = ({
  backTo,
  backLabel,
  totalCount,
  filters,
  selection,
  onRestoreAll,
  onEmptyBin,
  onBulkRestore,
  onBulkDelete,
  isRestoreAllLoading = false,
  isEmptyBinLoading = false,
}) => {
  const navigate = useNavigate();
  const { isTabletSmallDown } = useResponsive();
  // Com busca ativa, totalCount é só o resultado; a lixeira pode ter itens
  const hasItems = totalCount > 0 || filters.isFilterActive;
  const { selectionMode, selectedCount } = selection;

  return (
    <div className={styles.controlsSection}>
      <div className={styles.topRow}>
        <div className={styles.searchWrap}>
          <IconToggleButton
            icon={LuArrowLeft}
            iconSize={18}
            ariaLabel={backLabel}
            title={backLabel}
            variant="outline"
            scheme="neutral"
            onClick={() => navigate(backTo)}
          />
          <EventsSearchInput value={filters.search} onChange={filters.onSearchChange} placeholder="Buscar na lixeira..." />
        </div>

        {hasItems && (
          <div className={styles.actions}>
            {!selectionMode && (
              <Button variant="outline" scheme="neutral" size="md" leftIcon={PiSelectionBold} onClick={selection.enterSelectionMode}>
                {isTabletSmallDown ? undefined : "Selecionar"}
              </Button>
            )}
            <Button variant="outline" scheme="neutral" size="md" leftIcon={LuRotateCcw} loading={isRestoreAllLoading} onClick={onRestoreAll}>
              {isTabletSmallDown ? undefined : "Restaurar todos"}
            </Button>
            <Button variant="filled" scheme="danger" size="md" leftIcon={LuTrash2} loading={isEmptyBinLoading} onClick={onEmptyBin}>
              {isTabletSmallDown ? undefined : "Esvaziar lixeira"}
            </Button>
          </div>
        )}
      </div>

      <div className={styles.filtersRow}>
        <SelectDropdown<FormBinSort>
          options={SORT_OPTIONS}
          selected={filters.sort}
          onChange={(value) => filters.setSort(value ?? "recent")}
          placeholder="Ordenar"
          icon={MdSort}
          dropdownMaxWidth={220}
        />
        {filters.isFilterActive && (
          <Button variant="ghost" scheme="neutral" size="sm" onClick={filters.resetFilters}>
            Limpar busca
          </Button>
        )}
        <span className={styles.totalCount}>
          {totalCount} formulário{totalCount === 1 ? "" : "s"}
        </span>
      </div>

      {selectionMode && (
        <div className={styles.selectionBar}>
          <DefaultCheckbox
            checked={selection.isPageFullySelected}
            onChange={selection.togglePageSelection}
            size={18}
            ariaLabel="Selecionar todos da página"
            color="#e81a1a"
          />
          <span className={styles.selectionCount}>{selectedCount === 1 ? "1 selecionado" : `${selectedCount} selecionados`}</span>
          <div className={styles.selectionActions}>
            <Button variant="outline" scheme="neutral" size="sm" leftIcon={LuRotateCcw} disabled={selectedCount === 0} onClick={onBulkRestore}>
              {isTabletSmallDown ? `(${selectedCount})` : `Restaurar (${selectedCount})`}
            </Button>
            <Button variant="outline" scheme="danger" size="sm" leftIcon={LuTrash2} disabled={selectedCount === 0} onClick={onBulkDelete}>
              {isTabletSmallDown ? `(${selectedCount})` : `Excluir definitivamente (${selectedCount})`}
            </Button>
            <IconToggleButton
              icon={LuX}
              iconSize={16}
              ariaLabel="Sair da seleção"
              variant="ghost"
              scheme="neutral"
              onClick={selection.exitSelectionMode}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default FormBinControls;
