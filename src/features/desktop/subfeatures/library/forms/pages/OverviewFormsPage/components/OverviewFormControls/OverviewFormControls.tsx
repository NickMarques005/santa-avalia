import React from "react";
import { LuPlus, LuList, LuGrid2X2, LuUsers, LuArchiveRestore, LuTrash2 } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import SelectionModeBar, { type SelectionModeControls } from "@/shared/components/composition/action-bar/SelectionModeBar";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import ToolbarGroup from "@/shared/components/composition/toolbar/ToolbarGroup";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import VerticalDivider from "@/shared/components/primitives/divider/VerticalDivider";
import Button from "@/shared/components/controls/toggle/button/Button";
import EventsSearchInput from "@/features/events/components/EventsSearchInput";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import type {
  RenderViewType,
  ViewToggleOption,
} from "@/shared/types/controls/view.types";
import type {
  FilterControls,
  SearchInputControls,
  ViewToggleControls,
} from "@/shared/types/controls/control.types";
import styles from "./OverviewFormControls.module.scss";
import { formOverviewSorterOptions, FormOverviewSortValue, FormStatusFilterValue, FormsTabType } from "@/features/form/constants/formOverview.constants";
import type { FormStatus } from "@/features/form/types/form.types";
import type { MyFormsCounts } from "@/features/form/types/form.item.types";
import OverviewFormTypeToggle from "../OverviewFormTypeToggle";
import FormsStatusTabs from "../FormsStatusTabs";
import { MdSort } from "react-icons/md";
import FilterSheet, {
  FilterSheetSection,
  FilterSheetSelect,
  FilterSheetTrigger,
} from "@/shared/components/composition/control/FilterSheet";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

const editingNowOptions: SelectDropdownOption<"all" | "editing">[] = [
  { value: "all", label: "Todos" },
  { value: "editing", label: "Sendo editados agora", icon: LuUsers },
];

const viewOptions: ViewToggleOption<RenderViewType>[] = [
  { value: "grid", icon: LuGrid2X2, ariaLabel: "Visualizar em grade" },
  { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
];

interface OverviewFormControlsProps {
  searchControls: SearchInputControls;
  tab: FormsTabType;
  onNavigateToTab: (tab: FormsTabType) => void;
  status: FormStatusFilterValue;
  onStatusChange: (status: FormStatusFilterValue) => void;
  /** Filtro "Sendo editados agora" (forms que você editou com outras pessoas editando agora). */
  editingNow?: boolean;
  onEditingNowChange?: (value: boolean) => void;
  statusCounts?: Record<FormStatus, number>;
  counts?: MyFormsCounts;
  sorterControls: FilterControls<FormOverviewSortValue>;
  viewToggleControls: ViewToggleControls<RenderViewType>;
  onCreateForm?: () => void;
  // Modo "desarquivar vários" — ausente = sem o botão (nenhum arquivado seu na aba)
  restoreMode?: SelectionModeControls;
  // Caminho da lixeira da biblioteca (forms individuais do usuário)
  binPath?: string;
}

const OverviewFormControls: React.FC<OverviewFormControlsProps> = ({
  searchControls,
  tab,
  onNavigateToTab,
  status,
  onStatusChange,
  editingNow = false,
  onEditingNowChange,
  statusCounts,
  counts,
  sorterControls,
  viewToggleControls,
  onCreateForm,
  restoreMode,
  binPath,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const filterSheet = useSimpleToggle(false);
  const showEditingNow = tab !== "public" && Boolean(onEditingNowChange);

  const restoreButton = restoreMode && !restoreMode.isActive && (
    <Button
      variant="outline"
      scheme="neutral"
      size="md"
      leftIcon={LuArchiveRestore}
      iconOnly={isMobileLargeDown}
      aria-label="Desarquivar vários"
      onClick={restoreMode.onEnter}
    >
      {isMobileLargeDown ? undefined : "Desarquivar vários"}
    </Button>
  );

  const binLink = binPath && (
    <ButtonLink to={binPath} variant="outline" scheme="neutral" size="md" leftIcon={LuTrash2} iconOnly={isMobileLargeDown} aria-label="Lixeira">
      {isMobileLargeDown ? undefined : "Lixeira"}
    </ButtonLink>
  );

  const restoreBar = restoreMode?.isActive && (
    <ToolbarRow>
      <SelectionModeBar
        actionVerb="desarquivar"
        actionLabel="Desarquivar"
        actionIcon={LuArchiveRestore}
        singularLabel="formulário"
        pluralLabel="formulários"
        selectedCount={restoreMode.selectedCount}
        selectableCount={restoreMode.selectableCount}
        isRunning={restoreMode.isRunning}
        onConfirm={restoreMode.onConfirm}
        onCancel={restoreMode.onCancel}
      />
    </ToolbarRow>
  );

  const viewToggle = (
    <ToggleGroup
      options={viewOptions}
      value={viewToggleControls.selected ?? "grid"}
      onChange={viewToggleControls.onChange}
      variant="square"
    />
  );

  const typeAndStatusRows = (
    <>
      <ToolbarRow wrap>
        <div className={styles.tabs}>
          <OverviewFormTypeToggle selected={tab} onNavigate={onNavigateToTab} counts={counts} />
        </div>
      </ToolbarRow>

      {tab !== "public" && (
        <ToolbarRow wrap>
          <FormsStatusTabs selected={status} onChange={onStatusChange} counts={statusCounts} />
        </ToolbarRow>
      )}
    </>
  );

  // Mobile: ordenação + "Sendo editados agora" vão para o FilterSheet, sobra uma linha só de controles.
  if (isMobileLargeDown) {
    const sortChanged = sorterControls.selected !== undefined && sorterControls.selected !== "recent";
    const activeFilterCount = Number(sortChanged) + Number(showEditingNow && editingNow);

    return (
      <BaseToolbar className={styles.toolbar}>
        <ToolbarRow>
          <SearchWrap maxWidth="100%" minWidth="0">
            <EventsSearchInput
              value={searchControls.search}
              onChange={searchControls.onSearchChange}
              placeholder="Buscar formulários..."
            />
          </SearchWrap>
        </ToolbarRow>

        <ToolbarRow spacingContent>
          <FilterSheetTrigger onOpen={filterSheet.open} activeCount={activeFilterCount} />
          <ToolbarGroup>
            {restoreButton}
            {binLink}
            {viewToggle}
          </ToolbarGroup>
        </ToolbarRow>

        <ToolbarRow>
          <Button
            variant="filled"
            scheme="danger"
            size="md"
            leftIcon={LuPlus}
            onClick={onCreateForm}
            className={styles.fullWidthBtn}
          >
            Criar Formulário
          </Button>
        </ToolbarRow>

        {typeAndStatusRows}

        {restoreBar}

        <FilterSheet
          subject="Formulários"
          open={filterSheet.isOpen}
          onClose={filterSheet.close}
          onReset={() => {
            sorterControls.onChange("recent");
            onEditingNowChange?.(false);
          }}
          resetDisabled={activeFilterCount === 0}
        >
          {showEditingNow && (
            <FilterSheetSection title="Edição">
              <FilterSheetSelect
                options={editingNowOptions}
                selected={editingNow ? "editing" : "all"}
                onChange={(value) => onEditingNowChange?.(value === "editing")}
              />
            </FilterSheetSection>
          )}
          <FilterSheetSection title="Ordenar por">
            <FilterSheetSelect
              options={formOverviewSorterOptions}
              selected={sorterControls.selected}
              onChange={(value) => sorterControls.onChange(value ?? "recent")}
            />
          </FilterSheetSection>
        </FilterSheet>
      </BaseToolbar>
    );
  }

  return (
    <BaseToolbar className={styles.toolbar}>
      <ToolbarRow spacingContent wrap>
        <ToolbarGroup grow>
          <SearchWrap maxWidth="280px" minWidth="220px">
            <EventsSearchInput
              value={searchControls.search}
              onChange={searchControls.onSearchChange}
              placeholder="Buscar formulários..."
            />
          </SearchWrap>

          <SelectDropdown<FormOverviewSortValue>
            options={formOverviewSorterOptions}
            selected={sorterControls.selected}
            onChange={(value) => sorterControls.onChange(value ?? "recent")}
            placeholder="Ordenar"
            dropdownMaxWidth={190}
            icon={MdSort}
          />

          {showEditingNow && (
            <Button
              variant={editingNow ? "glass" : "outline"}
              scheme={editingNow ? "primary" : "neutral"}
              size="md"
              leftIcon={LuUsers}
              onClick={() => onEditingNowChange?.(!editingNow)}
              aria-pressed={editingNow}
            >
              Sendo editados agora
            </Button>
          )}
        </ToolbarGroup>

        <ToolbarGroup wrap>
          {restoreButton}
          {binLink}
          {viewToggle}
          <VerticalDivider />
          <Button
            variant="filled"
            scheme="danger"
            size="md"
            leftIcon={LuPlus}
            onClick={onCreateForm}
          >
            Criar Formulário
          </Button>
        </ToolbarGroup>
      </ToolbarRow>

      {typeAndStatusRows}

      {restoreBar}
    </BaseToolbar>
  );
};

export default OverviewFormControls;
