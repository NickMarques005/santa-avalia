import type { EventStatus } from "@/features/events/types/event.structure.types";

export type MyEventStatusFilterValue =
  | "all"
  | "in_progress"
  | "upcoming"
  | "closed"
  | "completed"
  | "cancelled"
  | "draft";

export const MY_EVENT_STATUS_FILTER_MAP: Record<
  MyEventStatusFilterValue,
  { label: string; status: EventStatus | undefined }
> = {
  all: { label: "Todos", status: undefined },
  in_progress: { label: "Em andamento", status: "in_progress" },
  upcoming: { label: "Pendentes", status: "upcoming" },
  closed: { label: "Encerrados", status: "closed" },
  completed: { label: "Concluídos", status: "completed" },
  cancelled: { label: "Cancelados", status: "cancelled" },
  draft: { label: "Rascunhos", status: "draft" },
};

export const MY_EVENT_FILTER_VALUES: MyEventStatusFilterValue[] = [
  "all",
  "in_progress",
  "upcoming",
  "closed",
  "completed",
  "draft",
];

export const isValidMyEventStatusFilterValue = (
  v?: string,
): v is MyEventStatusFilterValue => !!v && v in MY_EVENT_STATUS_FILTER_MAP;
