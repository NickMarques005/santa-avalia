import type { EventStatus } from "@/shared/types/features/event/event.structure.types";

export type MyEventStatusFilterValue =
  | "all"
  | "in_progress"
  | "upcoming"
  | "completed"
  | "draft";

export const MY_EVENT_STATUS_FILTER_MAP: Record<
  MyEventStatusFilterValue,
  { label: string; statuses: EventStatus[] | undefined }
> = {
  all:         { label: "Todos",        statuses: undefined },
  in_progress: { label: "Em andamento", statuses: ["in_progress"] },
  upcoming:    { label: "Pendentes",    statuses: ["upcoming"] },
  completed:   { label: "Encerrados",   statuses: ["completed"] },
  draft:       { label: "Rascunhos",    statuses: ["draft"] },
};

export const MY_EVENT_FILTER_VALUES: MyEventStatusFilterValue[] = [
  "all",
  "in_progress",
  "upcoming",
  "completed",
  "draft",
];

export const isValidMyEventStatusFilterValue = (
  v?: string,
): v is MyEventStatusFilterValue =>
  !!v && (v in MY_EVENT_STATUS_FILTER_MAP);

export function mapMyEventFilterToStatuses(
  v?: string,
): EventStatus[] | undefined {
  if (!v || !isValidMyEventStatusFilterValue(v)) return undefined;
  return MY_EVENT_STATUS_FILTER_MAP[v].statuses;
}