import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

/**
 * Mapa global canônico de sorts.
 * - value é o identificador (string) usado no app / query
 * - label é o texto exibido nas dropdowns
 *
 * Usado `as const` para permitir inferência de tipo das chaves.
 */
export const GLOBAL_SORTER_MAP = {
  recent: { label: "Mais recentes", value: "recent" },
  oldest: { label: "Mais antigos", value: "oldest" },
  name_asc: { label: "Nome A-Z", value: "name_asc" },
  name_desc: { label: "Nome Z-A", value: "name_desc" },
  created_at: { label: "Data de criação", value: "created_at" },
  updated_at: { label: "Última edição", value: "updated_at" },
  most_used: { label: "Mais usados", value: "most_used" },
  most_answered: { label: "Mais respondidos", value: "most_answered" },
  least_answered: { label: "Menos respondidos", value: "least_answered" },
  recent_edit: { label: "Última edição", value: "recent_edit" },
  grade_desc: { label: "Maior nota", value: "grade_desc" },
  grade_asc: { label: "Menor nota", value: "grade_asc" },
} as const;

/**
 * Tipo derivado das chaves do mapa global.
 */
export type GlobalSorterValue = keyof typeof GLOBAL_SORTER_MAP;

/**
 * Array com os valores
 */
export const GLOBAL_SORTER_VALUES = Object.keys(GLOBAL_SORTER_MAP) as GlobalSorterValue[];

export const GLOBAL_SORTER_DROPDOWN_OPTIONS: SelectDropdownOption<GlobalSorterValue>[] =
  GLOBAL_SORTER_VALUES.map((k) => ({
    label: GLOBAL_SORTER_MAP[k].label,
    value: k,
  }));

/** valida se é um valor presente no mapa global */
export const isValidSorterValue = (v: string | undefined): v is GlobalSorterValue =>
  !!v && (v in GLOBAL_SORTER_MAP);

/** normaliza (se for válido retorna como GlobalSorterValue, senão retorna undefined) */
export const normalizeSorterValue = (v?: string): GlobalSorterValue | undefined =>
  isValidSorterValue(v) ? (v as GlobalSorterValue) : undefined;