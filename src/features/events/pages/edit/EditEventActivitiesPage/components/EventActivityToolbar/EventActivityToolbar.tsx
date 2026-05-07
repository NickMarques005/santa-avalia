import React from "react";
import styles from "./EventActivityToolbar.module.scss";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import {
  EventActivityScope,
  ActivityTimeRange,
} from "@/shared/types/features/activity/activity.types";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { EventActivityToolbarProps } from "./types";
import { FaCheck } from "react-icons/fa6";
import { PiFileCsv } from "react-icons/pi";
import { LuClock, LuFilter } from "react-icons/lu";

const timeRangeOptions: SelectDropdownOption<ActivityTimeRange>[] = [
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
    value: "this-semester",
    label: "Este semestre",
  },
  {
    value: "this-year",
    label: "Este ano",
  },
  {
    value: "all",
    label: "Todas",
  },
];

const scopeFilterOptions: SelectDropdownOption<EventActivityScope | "all">[] = [
  {
    value: "all",
    label: "Todos os tipos",
  },
  {
    value: "project",
    label: "Projeto",
  },
  {
    value: "evaluation",
    label: "Avaliação",
  },
  {
    value: "manage-user",
    label: "Usuários",
  },
  {
    value: "form",
    label: "Formulário",
  },
  {
    value: "form-builder",
    label: "Construtor",
  },
  {
    value: "chat",
    label: "Chat",
  },
  {
    value: "event-settings",
    label: "Configurações",
  },
  {
    value: "resource",
    label: "Recursos",
  },
  {
    value: "report",
    label: "Relatórios",
  },
];

const EventActivityToolbar: React.FC<EventActivityToolbarProps> = ({
  timeRange,
  onTimeRangeChange,
  scopeFilter,
  onScopeFilterChange,
  onExport,
  onMarkAllRead,
}) => {
  return (
    <BaseToolbar className={styles.toolbar}>
      <ToolbarRow spacingContent>
        <div className={styles.containerRow}>
          <SelectDropdown<ActivityTimeRange>
            options={timeRangeOptions}
            selected={timeRange}
            onChange={onTimeRangeChange}
            placeholder="Período"
            icon={LuClock}
          />
          <SelectDropdown<EventActivityScope | "all">
            options={scopeFilterOptions}
            selected={scopeFilter}
            onChange={(v) =>
              onScopeFilterChange(v as EventActivityScope | "all")
            }
            placeholder="Tipo"
            icon={LuFilter}
          />
        </div>

        <ActionDropdown
          variant="toggle-icon-light"
          ariaLabel="Mais ações"
          iconSize={20}
          actions={[
            {
              label: "Marcar tudo como lido",
              value: "mark_all",
              icon: FaCheck,
            },
            {
              label: "Exportar CSV",
              value: "export_csv",
              icon: PiFileCsv,
            },
          ]}
          onSelect={(v) => {
            if (v === "mark_all" && onMarkAllRead) onMarkAllRead();
            if (v === "export_csv" && onExport) onExport();
          }}
        />
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default EventActivityToolbar;
