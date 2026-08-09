import React from "react";
import styles from "./EventTasksControls.module.scss";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import ToolbarGroup from "@/shared/components/composition/toolbar/ToolbarGroup";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import { FilterOption } from "@/shared/types/components/filter.types";
import { PiFileCsv } from "react-icons/pi";
import {
  LuArrowDownWideNarrow,
  LuArrowUpNarrowWide,
  LuClock4,
  LuFlag,
  LuPlus,
  LuRefreshCw,
  LuTriangleAlert,
} from "react-icons/lu";
import type {
  ManualTaskStatus,
  TaskPriority,
} from "@/features/tasks/types/task.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { taskStatusFilterOptions } from "@/features/tasks/constants/task-status.map";
import { taskPriorityFilterOptions } from "@/features/tasks/constants/task-priority.map";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import ComboBox from "@/shared/components/overlay/dropdown/ComboBox";
import TaskViewToggle from "@/features/tasks/components/TaskViewToggle";
import { eventTasksSortOptions } from "@/features/tasks/constants/eventTaskSort.options";
import { EventTasksSortOrder } from "@/features/tasks/types/task-controls.types";
import clsx from "clsx";

function buildStatusPillOptions(
  statusCounts: Record<string, number>,
  totalCount: number,
): FilterOption<ManualTaskStatus | "all">[] {
  return [
    { value: "all", label: "Todas", count: totalCount },
    ...taskStatusFilterOptions.map((opt) => ({
      value: opt.value,
      label: opt.label,
      count: statusCounts[opt.value] ?? 0,
    })),
  ];
}

interface EventTasksControlsProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: ManualTaskStatus | "all";
  onStatusFilterChange: (value: ManualTaskStatus | "all") => void;
  statusCounts: Record<string, number>;
  totalCount: number;
  priorityFilter: TaskPriority | "all";
  onPriorityFilterChange: (value: TaskPriority | "all") => void;
  eventOptions: { value: string; label: string }[];
  eventFilter: string[];
  onEventFilterChange: (ids: string[]) => void;
  overdueOnly: boolean;
  onOverdueOnlyChange: (value: boolean) => void;
  overdueCount: number;
  sortOrder: EventTasksSortOrder;
  onSortOrderChange: (value: EventTasksSortOrder) => void;
  view: RenderViewType;
  onViewChange: (view: RenderViewType) => void;
  onExport: () => void;
  onRefresh: () => void;
  onCreateTask: () => void;
  isRefreshing?: boolean;
}

const EventTasksControls: React.FC<EventTasksControlsProps> = ({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  statusCounts,
  totalCount,
  priorityFilter,
  onPriorityFilterChange,
  eventOptions,
  eventFilter,
  onEventFilterChange,
  overdueOnly,
  onOverdueOnlyChange,
  overdueCount,
  sortOrder,
  onSortOrderChange,
  view,
  onViewChange,
  onExport,
  onRefresh,
  onCreateTask,
  isRefreshing,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const sortIcon =
    sortOrder === "dueSoon"
      ? LuClock4
      : sortOrder === "oldest"
        ? LuArrowUpNarrowWide
        : LuArrowDownWideNarrow;
  const statusPillOptions = buildStatusPillOptions(statusCounts, totalCount);

  return (
    <BaseToolbar className={styles.toolbar}>
      <ToolbarRow spacingContent wrap>
        <ToolbarGroup grow wrap={isMobileLargeDown}>
          <SearchWrap
            maxWidth={isMobileLargeDown ? "100%" : "280px"}
            minWidth="220px"
          >
            <SearchDynamicInputField
              value={search}
              onChange={onSearchChange}
              placeholder="Pesquisar tarefas ou eventos..."
              inputSize="sm"
            />
          </SearchWrap>

          <SelectDropdown<EventTasksSortOrder>
            options={eventTasksSortOptions}
            selected={sortOrder}
            onChange={(value) => onSortOrderChange(value ?? "recent")}
            placeholder="Ordenar"
            icon={sortIcon}
          />

          <SelectDropdown<TaskPriority>
            options={taskPriorityFilterOptions}
            selected={priorityFilter === "all" ? undefined : priorityFilter}
            onChange={(value) => onPriorityFilterChange(value ?? "all")}
            placeholder="Prioridade"
            icon={LuFlag}
            showClearOption
            clearOptionLabel="Todas as prioridades"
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
          <TaskViewToggle selected={view} onChange={onViewChange} />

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

          <Button
            scheme="primary"
            variant="filled"
            leftIcon={LuPlus}
            onClick={onCreateTask}
          >
            Nova Tarefa
          </Button>
        </ToolbarGroup>
      </ToolbarRow>

      <ToolbarRow spacingContent wrap>
        <PillFilterGroup<ManualTaskStatus | "all">
          options={statusPillOptions}
          selected={statusFilter}
          onChange={onStatusFilterChange}
          variant="outlined"
          size="sm"
          showCount
        />

        {/* Independente do grupo acima de propósito — atrasada combina com
            qualquer status, não é um chip exclusivo do mesmo grupo. */}
        <Button
          type="button"
          scheme={overdueOnly ? "danger" : "neutral"}
          variant={overdueOnly ? "filled" : "outline"}
          size="sm"
          radius="pill"
          leftIcon={LuTriangleAlert}
          onClick={() => onOverdueOnlyChange(!overdueOnly)}
          aria-pressed={overdueOnly}
        >
          Atrasadas
          {overdueCount > 0 && (
            <span
              className={clsx(
                styles.overdueBadge,
                overdueOnly && styles.overdueBadgeActive,
              )}
            >
              {overdueCount}
            </span>
          )}
        </Button>
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default EventTasksControls;
