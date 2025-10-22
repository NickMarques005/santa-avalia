import { EventStatus } from "@/shared/types/features/event/event.structure.types";

/**
 * Mapa de opções que aparecem na UI para "Meus Eventos".
 * Cada chave é o `value` usado na UI e o campo `statuses` indica
 * quais EventStatus(s) correspondem a essa opção — usado para filtrar a query.
 *
 * - 'all' => statuses = undefined (sem filtro)
 * - outras chaves => lista de EventStatus a serem aplicados
 */
export const MY_EVENT_STATUS_FILTER_MAP = {
  all: { label: "Todos", statuses: undefined as EventStatus[] | undefined },
  in_progress: { label: "Em andamento", statuses: ["in_progress"] as EventStatus[] },
  upcoming: { label: "Pendentes", statuses: ["upcoming"] as EventStatus[] },
  completed: { label: "Encerrados", statuses: ["completed"] as EventStatus[] },
  draft: { label: "Rascunhos", statuses: ["draft"] as EventStatus[] },
} as const;

/** Tipo derivado dos valores aceitos pelo filtro de Meus Eventos (keys do mapa) */
export type MyEventStatusFilterValue = keyof typeof MY_EVENT_STATUS_FILTER_MAP;

/** Lista de valores aceitos (útil para validação) */
export const MY_EVENT_FILTER_VALUES = Object.keys(MY_EVENT_STATUS_FILTER_MAP) as MyEventStatusFilterValue[];

/** Valida se uma string é um valor válido do filtro de Meus Eventos */
export const isValidMyEventStatusFilterValue = (v?: string): v is MyEventStatusFilterValue =>
  !!v && (v in MY_EVENT_STATUS_FILTER_MAP);

/**
 * Converte um `MyEventStatusFilterValue` (UI) para a lista de EventStatus (ou undefined para 'all').
 * Use isso quando for montar a query para o backend.
 */
export function mapMyEventFilterToStatuses(v?: string): EventStatus[] | undefined {
  if (!v) return undefined;
  if (!isValidMyEventStatusFilterValue(v)) return undefined;
  return MY_EVENT_STATUS_FILTER_MAP[v].statuses;
}