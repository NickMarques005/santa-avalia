import { ImportantNoticeFilterValue } from "@/features/desktop/sub-features/notifications/pages/ImportantNoticesPage/layout";
import { FilterOption } from "@/types/components/filter";

export const importantNoticeFilterOptions: FilterOption<ImportantNoticeFilterValue>[] = [
    { label: "Todos", value: "all" },
    { label: "Avisos de Eventos", value: "events" },
    { label: "Solicitações", value: "requests" },
    { label: "Formulários", value: "forms" },
    { label: "Outros", value: "others" },
];