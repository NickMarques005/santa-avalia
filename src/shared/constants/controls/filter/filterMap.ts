import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { EventLifecycleFilterValue, RelativePeriodFilterValue } from "@/shared/types/controls/filter.types";

/**
 * Mapa global canônico de filtros de período.
 * Mesmo padrão do GLOBAL_SORTER_MAP: value é o identificador usado no
 * app/query, label é o texto exibido. `as const` permite inferência das
 * chaves como union type.
 */
export const GLOBAL_PERIOD_FILTER_MAP = {
  thisWeek: { label: "Esta semana", value: "thisWeek" },
  thisMonth: { label: "Este mês", value: "thisMonth" },
  next30Days: { label: "Próximos 30 dias", value: "next30Days" },
  next3Months: { label: "Próximos 3 meses", value: "next3Months" },
  lastMonth: { label: "Último mês", value: "lastMonth" },
  last3Months: { label: "Últimos 3 meses", value: "last3Months" },
  thisYear: { label: "Este ano", value: "thisYear" },
} as const satisfies Record<
  RelativePeriodFilterValue,
  SelectDropdownOption<RelativePeriodFilterValue>
>;

export type GlobalPeriodFilterValue = keyof typeof GLOBAL_PERIOD_FILTER_MAP;

export const GLOBAL_PERIOD_FILTER_VALUES = Object.keys(
  GLOBAL_PERIOD_FILTER_MAP,
) as GlobalPeriodFilterValue[];

/**
 * Mapa global canônico de filtros de status/ciclo de vida.
 */
export const EVENT_LIFECYCLE_FILTER_MAP = {
  upcoming: { label: "Próximos", value: "upcoming" },
  inProgress: { label: "Em andamento", value: "inProgress" },
  closed: { label: "Encerrados", value: "closed" },
  completed: { label: "Concluídos", value: "completed" },
  cancelled: { label: "Cancelados", value: "cancelled" },
} as const satisfies Record<
  EventLifecycleFilterValue,
  SelectDropdownOption<EventLifecycleFilterValue>
>;

export type EventLifecycleFilterMapValue =
  keyof typeof EVENT_LIFECYCLE_FILTER_MAP;

export const EVENT_LIFECYCLE_FILTER_VALUES = Object.keys(
  EVENT_LIFECYCLE_FILTER_MAP,
) as EventLifecycleFilterMapValue[];

/** valida se é um valor presente no mapa global de período */
export const isValidPeriodFilterValue = (
  v: string | undefined,
): v is GlobalPeriodFilterValue => !!v && v in GLOBAL_PERIOD_FILTER_MAP;

/** valida se é um valor presente no mapa global de lifecycle */
export const isValidLifecycleFilterValue = (
  v: string | undefined,
): v is EventLifecycleFilterMapValue => !!v && v in EVENT_LIFECYCLE_FILTER_MAP;

/**
 * Constrói as options de um subconjunto do mapa global de período.
 * Permite que cada feature (NextEvents, CompletedEvents, etc) escolha
 * só os valores que faz sentido exibir, sem duplicar labels.
 *
 * Exemplo:
 *   buildPeriodFilterOptions(["thisWeek", "thisMonth"])
 */
export const buildPeriodFilterOptions = <K extends GlobalPeriodFilterValue>(
  keys: K[],
): SelectDropdownOption<K>[] =>
  keys.map((k) => ({
    label: GLOBAL_PERIOD_FILTER_MAP[k].label,
    value: k,
  }));

/**
 * Constrói as options de um subconjunto do mapa global de lifecycle.
 */
export const buildEventLifecycleFilterOptions = <
  K extends EventLifecycleFilterValue,
>(
  keys: K[],
): SelectDropdownOption<K>[] =>
  keys.map((k) => ({
    label: EVENT_LIFECYCLE_FILTER_MAP[k].label,
    value: k,
  }));
