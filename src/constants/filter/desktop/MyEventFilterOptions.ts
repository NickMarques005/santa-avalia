import { FilterOption } from "@/types/components/FilterTypes";

export const myEventFilterOptions: FilterOption[] = [
    { label: "Todos", value: "all" },
    { label: "Em andamento", value: "in_progress" },
    { label: "Pendentes", value: "pending" },
    { label: "Encerrados", value: "finished" },
    { label: "Rascunhos", value: "draft" },
];