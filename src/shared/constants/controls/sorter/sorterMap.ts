import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

/**
 * Mapa global canônico de sorts.
 * - value é o identificador (string) usado no app / query
 * - label é o texto exibido nas dropdowns
 *
 * Usado `as const` para permitir inferência de tipo das chaves.
 */
export const GLOBAL_SORTER_MAP = {
  dateDesc: { label: "Mais recentes", value: "dateDesc" },
  dateAsc: { label: "Mais antigos", value: "dateAsc" },
  nameAsc: { label: "Nome A-Z", value: "nameAsc" },
  nameDesc: { label: "Nome Z-A", value: "nameDesc" },
  createdAt: { label: "Data de criação", value: "createdAt" },
  eventDate: { label: "Data do evento (mais próxima)", value: "eventDate" },
  updatedAt: { label: "Última edição", value: "updatedAt" },
  mostUsed: { label: "Mais usados", value: "mostUsed" },
  mostAnswered: { label: "Mais respondidos", value: "mostAnswered" },
  leastAnswered: { label: "Menos respondidos", value: "leastAnswered" },
  mostProjects: { label: "Mais projetos", value: "mostProjects" },
  gradeDesc: { label: "Maior nota", value: "gradeDesc" },
  gradeAsc: { label: "Menor nota", value: "gradeAsc" },
  mostSaved: { label: "Mais salvos", value: "mostSaved" },
} as const;

/**
 * Tipo derivado das chaves do mapa global.
 */
export type GlobalSorterValue = keyof typeof GLOBAL_SORTER_MAP;

/**
 * Array com os valores
 */
export const GLOBAL_SORTER_VALUES = Object.keys(
  GLOBAL_SORTER_MAP,
) as GlobalSorterValue[];

export const GLOBAL_SORTER_DROPDOWN_OPTIONS: SelectDropdownOption<GlobalSorterValue>[] =
  GLOBAL_SORTER_VALUES.map((k) => ({
    label: GLOBAL_SORTER_MAP[k].label,
    value: k,
  }));

/** valida se é um valor presente no mapa global */
export const isValidSorterValue = (
  v: string | undefined,
): v is GlobalSorterValue => !!v && v in GLOBAL_SORTER_MAP;

/** normaliza (se for válido retorna como GlobalSorterValue, senão retorna undefined) */
export const normalizeSorterValue = (
  v?: string,
): GlobalSorterValue | undefined =>
  isValidSorterValue(v) ? (v as GlobalSorterValue) : undefined;
