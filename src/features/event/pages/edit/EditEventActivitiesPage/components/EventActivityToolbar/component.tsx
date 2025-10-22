import React from "react";
import styles from "./EventActivityToolbar.module.scss";
import BaseToolbar from "@/shared/components/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/toolbar/ToolbarRow";
import SelectDropdown from "@/shared/components/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/dropdown/ActionDropdown";
import { EventActivityScope, ActivityTimeRange } from "@/shared/types/features/activity/activity.types";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { EventActivityToolbarProps } from "./types";

const timeRangeOptions: SelectDropdownOption<ActivityTimeRange>[] = [
    { value: "today", label: "Hoje" },
    { value: "this-week", label: "Esta semana" },
    { value: "this-month", label: "Este mês" },
    { value: "this-semester", label: "Este semestre" },
    { value: "this-year", label: "Este ano" },
    { value: "all", label: "Todas" },
];

const scopeFilterOptions: SelectDropdownOption<EventActivityScope | "all">[] = [
    { value: "all", label: "Todos os tipos" },
    { value: "project", label: "Projeto" },
    { value: "evaluation", label: "Avaliação" },
    { value: "manage-user", label: "Usuários" },
    { value: "form", label: "Formulário" },
    { value: "form-builder", label: "Construtor" },
    { value: "chat", label: "Chat" },
    { value: "event-settings", label: "Configurações" },
    { value: "resource", label: "Recursos" },
    { value: "report", label: "Relatórios" },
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
                        iconName="FaClock"
                    />
                    <SelectDropdown<EventActivityScope | "all">
                        options={scopeFilterOptions}
                        selected={scopeFilter}
                        onChange={(v) => onScopeFilterChange(v as EventActivityScope | "all")}
                        placeholder="Tipo"
                        iconName="FaFilter"
                    />
                </div>

                <ActionDropdown
                    variant="toggle-icon-light"
                    ariaLabel="Mais ações"
                    iconSize={20}
                    actions={[
                        { label: "Marcar tudo como lido", value: "mark_all", iconName: "FaCheck" },
                        { label: "Exportar CSV", value: "export_csv", iconName: "FaFileCsv" },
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