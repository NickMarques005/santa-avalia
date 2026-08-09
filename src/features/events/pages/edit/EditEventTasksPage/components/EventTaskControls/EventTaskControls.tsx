import React from "react";
import styles from "./EventTaskControls.module.scss";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import ToolbarGroup from "@/shared/components/composition/toolbar/ToolbarGroup";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import EventTaskViewToggle from "../EventTaskViewToggle";
import { FilterOption } from "@/shared/types/components/filter.types";
import { PiFileCsv } from "react-icons/pi";
import {
  LuFlag,
  LuLink,
  LuArrowDownWideNarrow,
  LuArrowUpNarrowWide,
  LuClock4,
  LuRefreshCw,
} from "react-icons/lu";
import type {
  ManualTaskStatus,
  TaskPriority,
  TaskRelatedType,
} from "@/features/tasks/types/task.types";
import type { TaskSortOrder } from "../../hooks/useEventTaskControls";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { taskStatusFilterOptions } from "@/features/tasks/constants/task-status.map";
import { taskPriorityFilterOptions } from "@/features/tasks/constants/task-priority.map";
import { eventTaskRelatedTypeOptions } from "../../constants/eventTaskRelated.options";
import { eventTaskSortOptions } from "../../constants/eventTaskSort.options";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";

function buildStatusPillOptions(
  statusCounts: Record<string, number>,
  totalCount: number,
): FilterOption<ManualTaskStatus | "all">[] {
  return [
    { value: "all", label: "Todos", count: totalCount },
    ...taskStatusFilterOptions.map((opt) => ({
      value: opt.value,
      label: opt.label,
      count: statusCounts[opt.value] ?? 0,
    })),
  ];
}

interface EventTaskControlsProps {
  search: string;
  onSearchChange: (value: string) => void;
  priorityFilter: TaskPriority | "all";
  onPriorityFilterChange: (value: TaskPriority | "all") => void;
  relatedTypeFilter: TaskRelatedType | "all";
  onRelatedTypeFilterChange: (value: TaskRelatedType | "all") => void;
  statusFilter: ManualTaskStatus | "all";
  onStatusFilterChange: (value: ManualTaskStatus | "all") => void;
  statusCounts: Record<string, number>;
  totalCount: number;
  sortOrder: TaskSortOrder;
  onSortOrderChange: (value: TaskSortOrder) => void;
  view: RenderViewType;
  onViewChange: (view: RenderViewType) => void;
  onExport: () => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
}

const EventTaskControls: React.FC<EventTaskControlsProps> = ({
  search,
  onSearchChange,
  priorityFilter,
  onPriorityFilterChange,
  relatedTypeFilter,
  onRelatedTypeFilterChange,
  statusFilter,
  onStatusFilterChange,
  statusCounts,
  totalCount,
  sortOrder,
  onSortOrderChange,
  view,
  onViewChange,
  onExport,
  onRefresh,
  isRefreshing,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const sortIcon =
    sortOrder === "oldest" ? LuArrowUpNarrowWide : LuArrowDownWideNarrow;
  const statusPillOptions = buildStatusPillOptions(statusCounts, totalCount);

  return (
    <BaseToolbar className={styles.toolbar}>
      <ToolbarRow spacingContent wrap>
        <ToolbarGroup grow wrap={isMobileLargeDown}>
          <SearchWrap
            maxWidth={isMobileLargeDown ? "100%" : "260px"}
            minWidth="200px"
          >
            <SearchDynamicInputField
              value={search}
              onChange={onSearchChange}
              placeholder="Pesquisar tarefas..."
              inputSize="sm"
            />
          </SearchWrap>

          <SelectDropdown<TaskPriority>
            options={taskPriorityFilterOptions}
            selected={priorityFilter === "all" ? undefined : priorityFilter}
            onChange={(value) => onPriorityFilterChange(value ?? "all")}
            placeholder="Prioridade"
            icon={LuFlag}
            showClearOption
            clearOptionLabel="Todas as prioridades"
          />

          <SelectDropdown<TaskRelatedType>
            options={eventTaskRelatedTypeOptions}
            selected={
              relatedTypeFilter === "all" ? undefined : relatedTypeFilter
            }
            onChange={(value) => onRelatedTypeFilterChange(value ?? "all")}
            placeholder="Relacionado"
            icon={LuLink}
            showClearOption
            clearOptionLabel="Todos os relacionados"
          />
        </ToolbarGroup>

        <ToolbarGroup grow wrap>
          <SelectDropdown<TaskSortOrder>
            options={eventTaskSortOptions}
            selected={sortOrder}
            onChange={(value) => onSortOrderChange(value ?? "recent")}
            placeholder="Ordenar"
            icon={sortOrder === "dueSoon" ? LuClock4 : sortIcon}
          />
          <ToolbarGroup>
            <EventTaskViewToggle selected={view} onChange={onViewChange} />

            <Button
              iconOnly
              leftIcon={LuRefreshCw}
              scheme="neutral"
              variant="outline"
              radius="circle"
              onClick={onRefresh}
              loading={isRefreshing}
              aria-label="Atualizar tarefas"
            />

            <ActionDropdown
              iconOnly
              ariaLabel="Mais ações"
              showChevron={false}
              actions={[
                { label: "Exportar CSV", value: "export_csv", icon: PiFileCsv },
              ]}
              onSelect={(v) => {
                if (v === "export_csv") onExport();
              }}
            />
          </ToolbarGroup>
        </ToolbarGroup>
      </ToolbarRow>

      <ToolbarRow wrap>
        <PillFilterGroup<ManualTaskStatus | "all">
          options={statusPillOptions}
          selected={statusFilter}
          onChange={onStatusFilterChange}
          variant="outlined"
          size="sm"
          showCount
        />
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default EventTaskControls;
