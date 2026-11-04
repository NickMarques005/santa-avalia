import { MyEventStatusFilterValue } from "@/shared/constants/controls/filter/eventTypeFilterMap";
import { FilterOption } from "@/shared/types/components/filter.types";

export const myEventFilterOptions: FilterOption<MyEventStatusFilterValue>[] = [
    { label: "Todos", value: "all" },
    { label: "Em andamento", value: "in_progress" },
    { label: "Pendentes", value: "upcoming" },
    { label: "Encerrados", value: "closed" },
    { label: "Concluídos", value: "completed" },
    { label: "Cancelados", value: "cancelled" },
    { label: "Rascunhos", value: "draft" },
];