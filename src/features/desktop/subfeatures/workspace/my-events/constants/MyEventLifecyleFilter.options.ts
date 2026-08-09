import { FilterOption } from "@/shared/types/components/filter.types";
import { PublicationStatusFilter } from "@/features/events/types/event-controls.types";

export const myEventLifecycleFilterOptions: FilterOption<PublicationStatusFilter>[] =
  [
    { label: "Todos", value: "all" },
    { label: "Publicados", value: "published" },
    { label: "Rascunhos", value: "draft" },
  ];
