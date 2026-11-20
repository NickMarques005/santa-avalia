import React, { useMemo } from "react";
import { LuArrowUpDown, LuEllipsisVertical, LuLink, LuUnlink, LuX } from "react-icons/lu";
import { TbTrash } from "react-icons/tb";
import { PiSelectionBold, PiSelectionSlashBold } from "react-icons/pi";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton/IconToggleButton";
import DefaultControlRow from "@/shared/components/composition/row/DefaultControlRow";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import ActiveFilterPills from "@/shared/components/filter/ActiveFilterPills";
import type { ActiveFilterPill } from "@/shared/components/filter/ActiveFilterPills/types";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import FilterSheet, {
  FilterSheetSection,
  FilterSheetSelect,
  FilterSheetTrigger,
} from "@/shared/components/composition/control/FilterSheet";
import ActivityDateJumpNavigation from "@/features/activities/components/ActivityDateJumpNavigation";
import { withDefinedOnly } from "@/shared/utils/composition/withDefinedOnly";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import { CompleteAdminManageReportPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import type { ActionDropdownOption, SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import {
  reportFormatFilterOptions,
  reportOriginFilterOptions,
  reportSorterOptions,
  reportTypeFilterOptions,
  withAllLabel,
} from "@/features/reports/constants/reportListControls.constants";
import type { AdminReportFilterOptions } from "@/features/admin/types/adminReport.types";
import AdminSearchInput from "@/features/admin/components/AdminSearchInput";
import {
  ADMIN_REPORT_CONTEXT_OPTIONS,
  ADMIN_REPORT_LIFECYCLE_CATEGORIES,
  ADMIN_REPORT_STATUS_OPTIONS,
  buildAllOption,
} from "../../constants/adminReportFilters.options";
import type { AdminReportFiltersApi, AdminReportViewType } from "../../hooks/useAdminReportFilters";
import styles from "./ManageReportsControls.module.scss";

type MoreAction = "select_reports" | "exit_selection";

const ADMIN_CHECKBOX_COLOR = "#2563eb";
const PILL_COLORS = { background: "#dbeafe", color: "#1d4ed8" };

const labelOf = <T extends string>(options: SelectDropdownOption<T>[], value: T) =>
  options.find((option) => option.value === value)?.label ?? String(value);

const formatIsoDate = (iso: string) => iso.split("-").reverse().join("/");

interface ManageReportsControlsProps {
  filters: AdminReportFiltersApi;
  filterOptions?: AdminReportFilterOptions;
  totalCount: number;
  // Seleção em lote
  selectionMode: boolean;
  // Barra de ações em lote: na tabela aparece com ao menos 1 selecionado; na grade, no modo de seleção
  showSelectionBar: boolean;
  selectionCount: number;
  isPageFullySelected: boolean;
  onEnterSelectionMode: () => void;
  onExitSelectionMode: () => void;
  onTogglePageSelection: () => void;
  onBulkTrash: () => void;
  onBulkRevokeShares: () => void;
}

const ManageReportsControls: React.FC<ManageReportsControlsProps> = ({
  filters,
  filterOptions,
  totalCount,
  selectionMode,
  showSelectionBar,
  selectionCount,
  isPageFullySelected,
  onEnterSelectionMode,
  onExitSelectionMode,
  onTogglePageSelection,
  onBulkTrash,
  onBulkRevokeShares,
}) => {
  const { isTabletSmallDown, isMobileLargeDown } = useResponsive();
  const filterSheet = useSimpleToggle(false);

  const {
    searchControls,
    lifecycleControls,
    typeFilterControls,
    formatFilterControls,
    statusFilterControls,
    originFilterControls,
    contextFilterControls,
    eventFilterControls,
    creatorFilterControls,
    sorterControls,
    viewToggleControls,
    viewToggleOptions,
    periodUnit,
    setPeriodUnit,
    anchorDate,
    setAnchorDate,
    isRangeActive,
    setIsRangeActive,
    dateFrom,
    dateTo,
    sharedOnly,
    setSharedOnly,
    activeFilterCount,
    resetFilters,
  } = filters;

  const eventOptions = useMemo(() => buildAllOption("Todos os eventos", filterOptions?.events), [filterOptions]);
  const creatorOptions = useMemo(() => buildAllOption("Todos os autores", filterOptions?.creators), [filterOptions]);

  const isTableView = (viewToggleControls.selected ?? "table") === "table";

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

  // A seleção não vale entre visualizações (a tabela tem checkboxes fixos; a grade, o modo de seleção).
  const handleViewChange = (value: AdminReportViewType) => {
    viewToggleControls.onChange(value);
    onExitSelectionMode();
  };

  const totalLabel = `${totalCount} resultado${totalCount === 1 ? "" : "s"}`;

  const viewToggle = (
    <ToggleGroup
      options={viewToggleOptions}
      value={viewToggleControls.selected ?? "table"}
      onChange={handleViewChange}
      variant="square"
      scheme="admin"
    />
  );

  const binLink = (
    <ButtonLink
      variant="filled"
      scheme="white"
      size="md"
      leftIcon={TbTrash}
      iconOnly={isTabletSmallDown}
      to={CompleteAdminManageReportPaths.BIN}
    >
      {isTabletSmallDown ? undefined : "Lixeira"}
    </ButtonLink>
  );

  // "Selecionar relatórios" só existe na grade — a tabela já tem a coluna de checkboxes.
  const moreMenu = !isTableView && (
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
  );

  const pills = (
    <PillFilterGroup
      options={ADMIN_REPORT_LIFECYCLE_CATEGORIES}
      selected={lifecycleControls.selected}
      onChange={lifecycleControls.onChange}
      variant="category-blue"
      showIcons
      iconSize={16}
    />
  );

  const sharedButton = (
    <Button
      variant={sharedOnly ? "filled" : "outline"}
      scheme={sharedOnly ? "admin" : "neutral"}
      size="sm"
      leftIcon={LuLink}
      aria-pressed={sharedOnly}
      onClick={() => setSharedOnly(!sharedOnly)}
    >
      Com link ativo
    </Button>
  );

  // Um chip por filtro ativo, com "x" para remover (o link ativo tem o próprio botão).
  const activeFilters = useMemo<ActiveFilterPill[]>(() => {
    const attributes = [
      { id: "type", name: "Tipo", options: reportTypeFilterOptions, control: typeFilterControls },
      { id: "format", name: "Formato", options: reportFormatFilterOptions, control: formatFilterControls },
      { id: "status", name: "Status", options: ADMIN_REPORT_STATUS_OPTIONS, control: statusFilterControls },
      { id: "context", name: "Evento ou apresentação", options: ADMIN_REPORT_CONTEXT_OPTIONS, control: contextFilterControls },
      { id: "origin", name: "Origem", options: reportOriginFilterOptions, control: originFilterControls },
      { id: "event", name: "Evento", options: eventOptions, control: eventFilterControls },
      { id: "creator", name: "Criado por", options: creatorOptions, control: creatorFilterControls },
    ] as {
      id: string;
      name: string;
      options: SelectDropdownOption<string>[];
      control: { selected: string; reset: () => void };
    }[];

    const pillsList: ActiveFilterPill[] = attributes
      .filter(({ control }) => control.selected !== "all")
      .map(({ id, name, options, control }) => ({
        id,
        label: `${name}: ${labelOf(options, control.selected)}`,
        onCancel: control.reset,
        ...PILL_COLORS,
      }));

    if (isRangeActive && dateFrom && dateTo) {
      pillsList.push({
        id: "period",
        label: `Período: ${formatIsoDate(dateFrom)}${dateFrom === dateTo ? "" : ` – ${formatIsoDate(dateTo)}`}`,
        onCancel: () => setIsRangeActive(false),
        ...PILL_COLORS,
      });
    }
    return pillsList;
  }, [
    contextFilterControls,
    typeFilterControls,
    formatFilterControls,
    statusFilterControls,
    originFilterControls,
    eventFilterControls,
    creatorFilterControls,
    eventOptions,
    creatorOptions,
    isRangeActive,
    dateFrom,
    dateTo,
    setIsRangeActive,
  ]);

  const selectionBar = showSelectionBar && (
    <div className={styles.selectionBar}>
      <DefaultCheckbox
        checked={isPageFullySelected}
        onChange={onTogglePageSelection}
        color={ADMIN_CHECKBOX_COLOR}
        size={18}
        ariaLabel="Selecionar todos da página"
      />
      <span className={styles.selectionCount}>
        {selectionCount === 1 ? "1 selecionado" : `${selectionCount} selecionados`}
      </span>
      <div className={styles.selectionActions}>
        <Button variant="outline" scheme="danger" size="sm" leftIcon={TbTrash} disabled={selectionCount === 0} onClick={onBulkTrash}>
          {isTabletSmallDown ? `(${selectionCount})` : `Lixeira (${selectionCount})`}
        </Button>
        <Button variant="outline" scheme="admin" size="sm" leftIcon={LuUnlink} disabled={selectionCount === 0} onClick={onBulkRevokeShares}>
          {isTabletSmallDown ? `(${selectionCount})` : `Revogar links (${selectionCount})`}
        </Button>
        <IconToggleButton icon={LuX} iconSize={16} ariaLabel="Sair da seleção" variant="ghost" scheme="neutral" onClick={onExitSelectionMode} />
      </div>
    </div>
  );

  // Todos os filtros ficam no "Filtros" — desktop e mobile compartilham o mesmo painel.
  const filtersPanel = (
    <FilterSheet
      subject="Relatórios"
      scheme="admin"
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
      <FilterSheetSection title="Status">
        <FilterSheetSelect options={withAllLabel(ADMIN_REPORT_STATUS_OPTIONS)} selected={statusFilterControls.selected} onChange={statusFilterControls.onChange} />
      </FilterSheetSection>
      <FilterSheetSection title="Evento ou apresentação">
        <FilterSheetSelect options={ADMIN_REPORT_CONTEXT_OPTIONS} selected={contextFilterControls.selected} onChange={contextFilterControls.onChange} />
      </FilterSheetSection>
      <FilterSheetSection title="Origem">
        <FilterSheetSelect options={withAllLabel(reportOriginFilterOptions)} selected={originFilterControls.selected} onChange={originFilterControls.onChange} />
      </FilterSheetSection>
      <FilterSheetSection title="Evento">
        <FilterSheetSelect options={withAllLabel(eventOptions)} selected={eventFilterControls.selected} onChange={eventFilterControls.onChange} />
      </FilterSheetSection>
      <FilterSheetSection title="Criado por">
        <FilterSheetSelect options={withAllLabel(creatorOptions)} selected={creatorFilterControls.selected} onChange={creatorFilterControls.onChange} />
      </FilterSheetSection>
      <FilterSheetSection title="Período">
        <ActivityDateJumpNavigation
          periodUnit={periodUnit}
          onPeriodUnitChange={setPeriodUnit}
          anchorDate={anchorDate}
          onAnchorDateChange={setAnchorDate}
          isRangeActive={isRangeActive}
          onRangeActiveChange={setIsRangeActive}
          size="sm"
          scheme="admin"
        />
      </FilterSheetSection>
      <FilterSheetSection title="Compartilhamento">{sharedButton}</FilterSheetSection>
      {isMobileLargeDown && (
        <FilterSheetSection title="Ordenar por">
          <FilterSheetSelect options={reportSorterOptions} selected={sorterControls.selected} onChange={sorterControls.onChange} />
        </FilterSheetSection>
      )}
    </FilterSheet>
  );

  if (isMobileLargeDown) {
    return (
      <div className={styles.controlsSection}>
        <AdminSearchInput
          value={searchControls.search}
          onChange={searchControls.onSearchChange}
          placeholder="Buscar relatórios..."
        />

        <div className={styles.mobileRow}>
          <FilterSheetTrigger onOpen={filterSheet.open} activeCount={activeFilterCount} scheme="admin" />
          <span className={styles.totalCount}>{totalLabel}</span>
          <div className={styles.mobileRowRight}>
            {viewToggle}
            {binLink}
            {moreMenu}
          </div>
        </div>

        {pills}
        <ActiveFilterPills filters={activeFilters} />
        {selectionBar}
        {filtersPanel}
      </div>
    );
  }

  return (
    <div className={styles.controlsSection}>
      <DefaultControlRow gap="1rem" className={styles.customRow}>
        <AdminSearchInput
          value={searchControls.search}
          onChange={searchControls.onSearchChange}
          placeholder="Buscar por título, evento, projeto ou autor..."
        />
        <div className={styles.toggleSection}>
          <FilterSheetTrigger onOpen={filterSheet.open} activeCount={activeFilterCount} scheme="admin" />
          <SelectDropdown
            options={reportSorterOptions}
            selected={sorterControls.selected}
            onChange={withDefinedOnly(sorterControls.onChange)}
            icon={LuArrowUpDown}
            placeholder="Ordenar"
            size="md"
            variant="blue"
            dropdownMaxWidth={220}
          />
          {viewToggle}
          {binLink}
          {moreMenu}
        </div>
      </DefaultControlRow>

      <DefaultControlRow>{pills}</DefaultControlRow>

      <div className={styles.resultsRow}>
        <ActiveFilterPills filters={activeFilters} className={styles.activePills} />
        <span className={styles.totalCount}>{totalLabel}</span>
        {sharedButton}
      </div>

      {selectionBar}
      {filtersPanel}
    </div>
  );
};

export default ManageReportsControls;
