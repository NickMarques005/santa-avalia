import { FilterOption } from "@/types/components/filter";

export const pendingEventFilterOptions: FilterOption[] = [
    { label: "Todos", value: "all" },
    { label: "Hoje", value: "today" },
    { label: "Essa semana", value: "week" },
    { label: "Aguardando aprovação", value: "pending" },
];