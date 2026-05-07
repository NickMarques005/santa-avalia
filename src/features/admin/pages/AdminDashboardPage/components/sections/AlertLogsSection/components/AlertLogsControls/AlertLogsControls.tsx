import React from "react";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import styles from "./AlertLogsControls.module.scss";
import { AlertContextFilter, AlertLevelFilter } from "@/features/admin/pages/AdminDashboardPage/hooks/useAlertLogsFilter";

const LEVEL_OPTIONS: { label: string; value: AlertLevelFilter }[] = [
    { label: "Todos os níveis", value: "all" },
    { label: "Error",           value: "error" },
    { label: "Warn",            value: "warn" },
    { label: "Info",            value: "info" },
    { label: "Debug",           value: "debug" },
];

const CONTEXT_OPTIONS: { label: string; value: AlertContextFilter }[] = [
    { label: "Todos os contextos", value: "all" },
    { label: "Formulários",        value: "form" },
    { label: "Avaliações",         value: "evaluation" },
    { label: "Eventos",            value: "event" },
    { label: "Solicitações",       value: "solicitation" },
    { label: "Usuários",           value: "user" },
    { label: "Autenticação",       value: "authentication" },
    { label: "Notificações",       value: "notification" },
];

interface AlertLogsControlsProps {
    levelFilter:      AlertLevelFilter;
    contextFilter:    AlertContextFilter;
    onLevelChange:    (v: string) => void;
    onContextChange:  (v: string) => void;
}

const AlertLogsControls: React.FC<AlertLogsControlsProps> = ({
    levelFilter,
    contextFilter,
    onLevelChange,
    onContextChange,
}) => (
    <div className={styles.controls}>
        <SelectDropdown
            options={CONTEXT_OPTIONS}
            selected={contextFilter}
            onChange={onContextChange}
            variant="blue"
        />
        <SelectDropdown
            options={LEVEL_OPTIONS}
            selected={levelFilter}
            onChange={onLevelChange}
            variant="blue"
        />
    </div>
);

export default AlertLogsControls;