import React from "react";
import styles from "./EvaluationsOverviewControls.module.scss";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import ToolbarGroup from "@/shared/components/composition/toolbar/ToolbarGroup";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ComboBox from "@/shared/components/overlay/dropdown/ComboBox";
import Button from "@/shared/components/controls/toggle/button/Button";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import {
  LuClock,
  LuFileText,
  LuGrid2X2,
  LuList,
  LuRefreshCw,
} from "react-icons/lu";
import { PiFileCsv, PiChartBar } from "react-icons/pi";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import { evaluationStatusFilterOptions } from "@/shared/constants/options/filter/evaluation/evaluationStatusFilter.options";
import { evaluationPeriodOptions } from "@/shared/constants/options/filter/evaluation/EvaluationPeriodFilter.options";
import type {
  EvaluationSortOrder,
  EvaluationPeriod,
} from "../../hooks/useEvaluationsOverviewControls";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import EvaluationStatusFilter from "@/features/evaluations/components/EvaluationStatusFilter";
import { MdSort } from "react-icons/md";

const sortOptions = [
  { value: "recent" as EvaluationSortOrder, label: "Mais recentes" },
  { value: "oldest" as EvaluationSortOrder, label: "Mais antigas" },
];

interface EvaluationsOverviewControlsProps {
  search: string;
  onSearchChange: (v: string) => void;
  sortOrder: EvaluationSortOrder;
  onSortOrderChange: (v: EvaluationSortOrder) => void;
  periodFilter: EvaluationPeriod;
  onPeriodFilterChange: (v: EvaluationPeriod) => void;
  eventOptions: { value: string; label: string }[];
  eventFilter: string[];
  onEventFilterChange: (ids: string[]) => void;
  statusFilter: EvaluationStatus | "all";
  onStatusFilterChange: (v: EvaluationStatus | "all") => void;
  statusCounts: Record<string, number>;
  totalCount: number;
  view: RenderViewType;
  onViewChange: (v: RenderViewType) => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
  onExportCSV: () => void;
  onGenerateReport: () => void;
  onViewStats: () => void;
}

const EvaluationsOverviewControls: React.FC<
  EvaluationsOverviewControlsProps
> = ({
  search,
  onSearchChange,
  sortOrder,
  onSortOrderChange,
  periodFilter,
  onPeriodFilterChange,
  eventOptions,
  eventFilter,
  onEventFilterChange,
  statusFilter,
  onStatusFilterChange,
  statusCounts,
  totalCount,
  view,
  onViewChange,
  onRefresh,
  isRefreshing,
  onExportCSV,
  onGenerateReport,
  onViewStats,
}) => {
  const statusPillOptions = evaluationStatusFilterOptions.map((opt) => ({
    ...opt,
    count: opt.value === "all" ? totalCount : (statusCounts[opt.value] ?? 0),
  }));

  return (
    <BaseToolbar className={styles.toolbar}>
      <ToolbarRow spacingContent wrap>
        <ToolbarGroup grow wrap>
          <SearchWrap maxWidth="260px" minWidth="220px">
            <SearchDynamicInputField
              value={search}
              onChange={onSearchChange}
              placeholder="Buscar avaliações..."
              inputSize="sm"
            />
          </SearchWrap>

          <SelectDropdown
            options={sortOptions}
            selected={sortOrder}
            onChange={(v) => onSortOrderChange(v ?? "recent")}
            placeholder="Ordenar"
            icon={MdSort}
          />

          <SelectDropdown
            options={evaluationPeriodOptions}
            selected={periodFilter}
            onChange={(v) =>
              onPeriodFilterChange((v ?? "any") as EvaluationPeriod)
            }
            placeholder="Período"
            icon={LuClock}
          />

          <ComboBox
            options={eventOptions}
            placeholder="Todos os eventos"
            initialSelected={eventFilter}
            onChange={onEventFilterChange}
            allowMultiple
            size="sm"
          />
        </ToolbarGroup>

        <ToolbarGroup>
          <ToggleGroup
            options={[
              { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
              {
                value: "grid",
                icon: LuGrid2X2,
                ariaLabel: "Visualizar em grade",
              },
            ]}
            value={view}
            onChange={onViewChange}
            variant="square"
          />

          <Button
            iconOnly
            leftIcon={LuRefreshCw}
            scheme="neutral"
            variant="outline"
            radius="circle"
            onClick={onRefresh}
            loading={isRefreshing}
            aria-label="Atualizar"
          />

          <ActionDropdown
            iconOnly
            ariaLabel="Mais ações"
            showChevron={false}
            actions={[
              { label: "Gerar relatório", value: "report", icon: LuFileText },
              { label: "Estatísticas", value: "stats", icon: PiChartBar },
              { label: "Exportar CSV", value: "export", icon: PiFileCsv },
            ]}
            onSelect={(v) => {
              if (v === "report") onGenerateReport();
              if (v === "stats") onViewStats();
              if (v === "export") onExportCSV();
            }}
          />
        </ToolbarGroup>
      </ToolbarRow>

      <ToolbarRow wrap>
        <EvaluationStatusFilter
          options={statusPillOptions}
          selected={statusFilter}
          onSelect={onStatusFilterChange}
        />
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default EvaluationsOverviewControls;
