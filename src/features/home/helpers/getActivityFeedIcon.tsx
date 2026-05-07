import React from "react";
import {
    LuCalendar,
    LuFolder,
    LuClipboardCheck,
    LuUser,
    LuBell,
    LuActivity,
} from "react-icons/lu";

/**
 * Retorna o ícone correspondente ao tipo de entidade da atividade.
 * Usado no ActivityFeedCard para enriquecer visualmente a timeline.
 */
export function getActivityFeedIcon(entityType?: string): React.ReactNode {
    switch (entityType) {
        case "event":
            return <LuCalendar />;
        case "project":
            return <LuFolder />;
        case "evaluation":
            return <LuClipboardCheck />;
        case "user":
            return <LuUser />;
        case "notification":
            return <LuBell />;
        default:
            return <LuActivity />;
    }
}