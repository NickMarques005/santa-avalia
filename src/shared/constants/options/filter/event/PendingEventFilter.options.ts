import { FilterOption } from "@/shared/types/components/filter.types";

export const pendingEventFilterOptions: FilterOption[] = [
    { label: "Todos", value: "all" },
    { label: "Hoje", value: "today" },
    { label: "Essa semana", value: "week" },
    { label: "Aguardando aprovação", value: "pending" },
];