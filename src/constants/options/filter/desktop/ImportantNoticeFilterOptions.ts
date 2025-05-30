import { ImportantNoticeFilterValue } from "@/pages/app/desktop/notifications/ImportantNoticesPage/layout";
import { FilterOption } from "@/types/components/FilterTypes";

export const importantNoticeFilterOptions: FilterOption<ImportantNoticeFilterValue>[] = [
    { label: "Todos", value: "all" },
    { label: "Avisos de Eventos", value: "events" },
    { label: "Solicitações", value: "requests" },
    { label: "Formulários", value: "forms" },
    { label: "Outros", value: "others" },
];