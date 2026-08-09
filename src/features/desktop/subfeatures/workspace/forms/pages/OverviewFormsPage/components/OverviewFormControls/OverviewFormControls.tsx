import React from "react";
import { LuPlus, LuList, LuGrid2X2 } from "react-icons/lu";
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
import { formOverviewSorterOptions, FormOverviewSortValue, FormTypeFilterValue } from "@/features/form/constants/formOverview.constants";
import OverviewFormTypeToggle from "../OverviewFormTypeToggle";
import { MdSort } from "react-icons/md";

const viewOptions: ViewToggleOption<RenderViewType>[] = [
  { value: "grid", icon: LuGrid2X2, ariaLabel: "Visualizar em grade" },
  { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
];

interface OverviewFormControlsProps {
  searchControls: SearchInputControls;
  typeFilterControls: FilterControls<FormTypeFilterValue>;
  sorterControls: FilterControls<FormOverviewSortValue>;
  viewToggleControls: ViewToggleControls<RenderViewType>;
  counts: Record<FormTypeFilterValue, number>;
  onCreateForm?: () => void;
}

// Mesma estrutura de EventTaskControls: BaseToolbar > ToolbarRow > ToolbarGroup,
// não um componente de slots próprio. Linha 1 = busca + ordenação de um lado,
// view toggle + criar do outro. Linha 2 (mobile) = criar em largura cheia.
// Linha 3 = PillFilterGroup lá no task; aqui é o OverviewFormTypeToggle,
// já que o filtro de tipo é o único filtro desta página.
const OverviewFormControls: React.FC<OverviewFormControlsProps> = ({
  searchControls,
  typeFilterControls,
  sorterControls,
  viewToggleControls,
  counts,
  onCreateForm,
}) => {
  const { isMobileLargeDown } = useResponsive();

  return (
    <BaseToolbar className={styles.toolbar}>
      <ToolbarRow spacingContent wrap>
        <ToolbarGroup grow wrap={isMobileLargeDown}>
          <SearchWrap
            maxWidth={isMobileLargeDown ? "100%" : "280px"}
            minWidth="220px"
          >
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
        </ToolbarGroup>

        <ToolbarGroup wrap>
          <ToggleGroup
            options={viewOptions}
            value={viewToggleControls.selected ?? "grid"}
            onChange={viewToggleControls.onChange}
            variant="square"
          />

          {!isMobileLargeDown && (
            <>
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
            </>
          )}
        </ToolbarGroup>
      </ToolbarRow>

      {isMobileLargeDown && (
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
      )}

      <ToolbarRow wrap>
        <OverviewFormTypeToggle
          selected={typeFilterControls.selected ?? "all"}
          onChange={typeFilterControls.onChange}
          counts={counts}
        />
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default OverviewFormControls;
