import React from "react";
import styles from "./MyTaskControls.module.scss";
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
  LuFlame,
  LuPlus,
  LuRefreshCw,
} from "react-icons/lu";
import type { ManualTaskStatus } from "@/features/tasks/types/task.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { taskStatusFilterOptions } from "@/features/tasks/constants/task-status.map";
import { myTaskSortOptions } from "@/features/tasks/constants/myTaskSort.options";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import { IconType } from "react-icons";
import MyTaskViewToggle from "../../../../../../../../tasks/components/TaskViewToggle";
import { MyTaskSortOrder } from "@/features/tasks/types/task-controls.types";

// Sem contagem por status aqui — GET /tasks/mine não devolve um breakdown
// por status (só o total da página filtrada atual), então mostrar um número
// por pill seria enganoso ao paginar/filtrar.
const STATUS_PILL_OPTIONS: FilterOption<ManualTaskStatus | "all">[] = [
  { value: "all", label: "Todas" },
  ...taskStatusFilterOptions.map((opt) => ({ value: opt.value, label: opt.label })),
];

const sortIconMap: Record<
  MyTaskSortOrder,
  IconType
> = {
  urgent: LuFlame,
  dueSoon: LuClock4,
  recent: LuArrowDownWideNarrow,
  oldest: LuArrowUpNarrowWide,
};

interface MyTaskControlsProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: ManualTaskStatus | "all";
  onStatusFilterChange: (value: ManualTaskStatus | "all") => void;
  sortOrder: MyTaskSortOrder;
  onSortOrderChange: (value: MyTaskSortOrder) => void;
  view: RenderViewType;
  onViewChange: (view: RenderViewType) => void;
  onExport: () => void;
  onRefresh: () => void;
  onCreateTask: () => void;
  isRefreshing?: boolean;
}

const MyTaskControls: React.FC<MyTaskControlsProps> = ({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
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

  return (
    <BaseToolbar className={styles.toolbar}>
      <ToolbarRow spacingContent wrap>
        <ToolbarGroup grow wrap={isMobileLargeDown}>
          <SearchWrap
            maxWidth={isMobileLargeDown ? "100%" : "320px"}
            minWidth="220px"
          >
            <SearchDynamicInputField
              value={search}
              onChange={onSearchChange}
              placeholder="Pesquisar tarefas..."
              inputSize="sm"
            />
          </SearchWrap>

          <SelectDropdown<MyTaskSortOrder>
            options={myTaskSortOptions}
            selected={sortOrder}
            onChange={(value) => onSortOrderChange(value ?? "urgent")}
            placeholder="Ordenar"
            icon={sortIconMap[sortOrder]}
          />
        </ToolbarGroup>

        <ToolbarGroup>
          <MyTaskViewToggle selected={view} onChange={onViewChange} />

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

      <ToolbarRow wrap>
        <PillFilterGroup<ManualTaskStatus | "all">
          options={STATUS_PILL_OPTIONS}
          selected={statusFilter}
          onChange={onStatusFilterChange}
          variant="outlined"
          size="sm"
        />
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default MyTaskControls;
