import React from "react";
import {
    LuCalendar,
    LuFolder,
    LuClipboardCheck,
    LuBell,
    LuActivity,
    LuBookOpen,
    LuFileChartColumn,
    LuFileText,
    LuListChecks,
    LuSettings2,
    LuUsers,
} from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";

/**
 * Retorna o ícone correspondente ao tipo de entidade da atividade.
 * Usado no ActivityFeedCard para enriquecer visualmente a timeline.
 */
export function getActivityFeedIcon(entityType?: string): React.ReactNode {
    switch (entityType) {
        case "event":
        case "event-info":
            return <LuCalendar />;
        case "event-settings":
            return <LuSettings2 />;
        case "discipline":
            return <LuBookOpen />;
        case "form":
        case "form-builder":
            return <LuFileText />;
        case "task":
            return <LuListChecks />;
        case "report":
            return <LuFileChartColumn />;
        case "manage-user":
            return <LuUsers />;
        case "project":
            return <LuFolder />;
        case "evaluation":
            return <LuClipboardCheck />;
        case "user":
            return <FaRegUser />;
        case "notification":
            return <LuBell />;
        default:
            return <LuActivity />;
    }
}