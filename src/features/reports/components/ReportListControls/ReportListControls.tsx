import React from "react";
import { LuGrid2X2, LuList } from "react-icons/lu";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import FilterSheet, {
  FilterSheetSection,
  FilterSheetSelect,
  FilterSheetTrigger,
} from "@/shared/components/composition/control/FilterSheet";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { ViewToggleOption } from "@/shared/types/controls/view.types";
import {
  reportFormatFilterOptions,
  reportOriginFilterOptions,
  reportSorterOptions,
  reportTypeFilterOptions,
  withAllLabel,
} from "@/features/reports/constants/reportListControls.constants";
import type { ReportListControlsApi } from "@/features/reports/hooks/useReportListControls";
import type { ReportListViewType } from "@/features/reports/types/reportList.types";
import styles from "./ReportListControls.module.scss";

const viewOptions: ViewToggleOption<ReportListViewType>[] = [
  { value: "grid", icon: LuGrid2X2, ariaLabel: "Visualizar em grade" },
  { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
];

interface ReportListControlsProps {
  controls: ReportListControlsApi;
  totalCount: number;
  // Filtro por evento (biblioteca). Ausente = lista já presa a um evento, sem o filtro.
  eventOptions?: SelectDropdownOption<string>[];
  // Ação principal da tela (ex.: "Criar relatório") — fica à direita no desktop e abaixo da busca no mobile.
  actions?: React.ReactNode;
}

// Controles de uma lista de relatórios: busca, filtros (tipo, formato, origem, evento), ordenação e
// visualização. No mobile só busca, contagem e visualização ficam à mostra; filtros e ordenação vão
// para o sheet.
const ReportListControls: React.FC<ReportListControlsProps> = ({ controls, totalCount, eventOptions, actions }) => {
  const {
    searchControls,
    typeFilterControls,
    formatFilterControls,
    originFilterControls,
    eventFilterControls,
    sorterControls,
    viewToggleControls,
    activeFilterCount,
    resetFilters,
  } = controls;

  const { isMobileLargeDown } = useResponsive();
  const filterSheet = useSimpleToggle(false);
  const totalLabel = `${totalCount} relatório${totalCount === 1 ? "" : "s"}`;

  const viewToggle = (
    <ToggleGroup
      options={viewOptions}
      value={viewToggleControls.selected ?? "grid"}
      onChange={viewToggleControls.onChange}
      variant="square"
    />
  );

  if (isMobileLargeDown) {
    return (
      <div className={styles.controls}>
        <SearchDynamicInputField
          value={searchControls.search}
          onChange={searchControls.onSearchChange}
          placeholder="Buscar relatórios..."
          inputSize="md"
          variant="filled"
          className={styles.searchFieldMobile}
        />

        <div className={styles.mobileActions}>
          <FilterSheetTrigger onOpen={filterSheet.open} activeCount={activeFilterCount} />
          <span className={styles.totalCount}>{totalLabel}</span>
          <div className={styles.mobileActionsRight}>{viewToggle}</div>
        </div>

        {actions && <div className={styles.mobileCta}>{actions}</div>}

        <FilterSheet
          subject="Relatórios"
          open={filterSheet.isOpen}
          onClose={filterSheet.close}
          onReset={resetFilters}
          resetDisabled={activeFilterCount === 0}
        >
          <FilterSheetSection title="Tipo">
            <FilterSheetSelect
              options={withAllLabel(reportTypeFilterOptions)}
              selected={typeFilterControls.selected}
              onChange={typeFilterControls.onChange}
            />
          </FilterSheetSection>
          <FilterSheetSection title="Formato">
            <FilterSheetSelect
              options={withAllLabel(reportFormatFilterOptions)}
              selected={formatFilterControls.selected}
              onChange={formatFilterControls.onChange}
            />
          </FilterSheetSection>
          <FilterSheetSection title="Origem">
            <FilterSheetSelect
              options={withAllLabel(reportOriginFilterOptions)}
              selected={originFilterControls.selected}
              onChange={originFilterControls.onChange}
            />
          </FilterSheetSection>
          {eventOptions && (
            <FilterSheetSection title="Evento">
              <FilterSheetSelect
                options={[{ value: "all", label: "Todos" }, ...eventOptions]}
                selected={eventFilterControls.selected}
                onChange={eventFilterControls.onChange}
              />
            </FilterSheetSection>
          )}
          <FilterSheetSection title="Ordenar por">
            <FilterSheetSelect
              options={reportSorterOptions}
              selected={sorterControls.selected}
              onChange={sorterControls.onChange}
            />
          </FilterSheetSection>
        </FilterSheet>
      </div>
    );
  }

  return (
    <div className={styles.controls}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <SearchDynamicInputField
            value={searchControls.search}
            onChange={searchControls.onSearchChange}
            placeholder="Buscar relatórios..."
            inputSize="md"
            variant="filled"
            className={styles.searchField}
          />

          <SelectDropdown
            options={reportTypeFilterOptions}
            selected={typeFilterControls.selected}
            onChange={withDefinedOnly(typeFilterControls.onChange)}
            placeholder="Tipo"
            size="md"
            variant="none"
          />

          <SelectDropdown
            options={reportFormatFilterOptions}
            selected={formatFilterControls.selected}
            onChange={withDefinedOnly(formatFilterControls.onChange)}
            placeholder="Formato"
            size="md"
            variant="none"
          />

          <SelectDropdown
            options={reportOriginFilterOptions}
            selected={originFilterControls.selected}
            onChange={withDefinedOnly(originFilterControls.onChange)}
            placeholder="Origem"
            size="md"
            variant="none"
          />

          {eventOptions && (
            <SelectDropdown
              options={[{ value: "all", label: "Todos os eventos" }, ...eventOptions]}
              selected={eventFilterControls.selected}
              onChange={withDefinedOnly(eventFilterControls.onChange)}
              placeholder="Evento"
              size="md"
              variant="none"
            />
          )}

          <SelectDropdown
            options={reportSorterOptions}
            selected={sorterControls.selected}
            onChange={withDefinedOnly(sorterControls.onChange)}
            placeholder="Ordenar"
            size="md"
            variant="none"
          />
        </div>

        <div className={styles.toolbarRight}>
          <span className={styles.totalCount}>{totalLabel}</span>
          {viewToggle}
          {actions}
        </div>
      </div>
    </div>
  );
};

export default ReportListControls;
