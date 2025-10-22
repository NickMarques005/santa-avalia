
import { NotificationFilterValue } from "@/features/notifications/components/NotificationFilters/types";
import { FilterOption } from "@/shared/types/components/filter.types";

export const notificationFilterOptions: FilterOption<NotificationFilterValue>[] = [
    { label: "Todos", value: "all" },
    { label: "Avisos de Eventos", value: "events" },
    { label: "Solicitações", value: "requests" },
    { label: "Formulários", value: "forms" },
    { label: "Outros", value: "others" },
];