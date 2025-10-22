/**
 * SorterOption: opção usada em dropdowns / selects
 */
export type SorterOption<T extends string = string> = {
  label: string;
  value: T;
};