import React from "react";
import styles from "./EventTaskToolbar.module.scss";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import {
  TaskTimeRange,
  TaskPriorityFilter,
  TaskStatusFilter,
} from "../../hooks/useEventTaskBehavior";
import { EventTaskToolbarProps } from "./types";
import { FaClock, FaFlag, FaCircleCheck } from "react-icons/fa6";
import { PiFileCsv } from "react-icons/pi";

const timeRangeOptions: SelectDropdownOption<TaskTimeRange>[] = [
  {
    value: "today",
    label: "Hoje",
  },
  {
    value: "this-week",
    label: "Esta semana",
  },
  {
    value: "this-month",
    label: "Este mês",
  },
  {
    value: "overdue",
    label: "Atrasadas",
  },
  {
    value: "all",
    label: "Todas",
  },
];

const priorityFilterOptions: SelectDropdownOption<TaskPriorityFilter>[] = [
  {
    value: "all",
    label: "Todas as prioridades",
  },
  {
    value: "critical",
    label: "Crítica",
  },
  {
    value: "high",
    label: "Alta",
  },
  {
    value: "medium",
    label: "Média",
  },
  {
    value: "low",
    label: "Baixa",
  },
];

const statusFilterOptions: SelectDropdownOption<TaskStatusFilter>[] = [
  {
    value: "all",
    label: "Todos os status",
  },
  {
    value: "todo",
    label: "A fazer",
  },
  {
    value: "in_progress",
    label: "Em progresso",
  },
  {
    value: "blocked",
    label: "Bloqueada",
  },
  {
    value: "done",
    label: "Concluída",
  },
  {
    value: "cancelled",
    label: "Cancelada",
  },
];

const EventTaskToolbar: React.FC<EventTaskToolbarProps> = ({
  timeRange,
  onTimeRangeChange,
  priorityFilter,
  onPriorityFilterChange,
  statusFilter,
  onStatusFilterChange,
  onExport,
}) => {
  return (
    <BaseToolbar className={styles.toolbar}>
      <ToolbarRow spacingContent>
        <div className={styles.containerRow}>
          <SelectDropdown<TaskTimeRange>
            options={timeRangeOptions}
            selected={timeRange}
            onChange={onTimeRangeChange}
            placeholder="Período"
            icon={FaClock}
          />
          <SelectDropdown<TaskPriorityFilter>
            options={priorityFilterOptions}
            selected={priorityFilter}
            onChange={onPriorityFilterChange}
            placeholder="Prioridade"
            icon={FaFlag}
          />
          <SelectDropdown<TaskStatusFilter>
            options={statusFilterOptions}
            selected={statusFilter}
            onChange={onStatusFilterChange}
            placeholder="Status"
            icon={FaCircleCheck}
          />
        </div>

        <ActionDropdown
          variant="toggle-icon-light"
          ariaLabel="Mais ações"
          iconSize={20}
          actions={[
            {
              label: "Exportar CSV",
              value: "export_csv",
              icon: PiFileCsv,
            },
          ]}
          onSelect={(v) => {
            if (v === "export_csv" && onExport) onExport();
          }}
        />
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default EventTaskToolbar;
