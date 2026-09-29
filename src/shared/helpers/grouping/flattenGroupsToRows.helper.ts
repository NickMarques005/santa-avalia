export type GroupedRow<T> =
  | { kind: "header"; key: string; label: string }
  | { kind: "item"; key: string; data: T; index: number; isLastInGroup: boolean };

export interface FlattenableGroup<T> {
  key: string;
  label: string;
  items: T[];
}

/**
 * Achata grupos {key,label,items[]} numa lista única de linhas (header +
 * item), para renderização em componentes virtualizados que só entendem
 * um array plano de T (VirtualizedList/VirtualizedGrid).
 */
export function flattenGroupsToRows<T>(
  groups: FlattenableGroup<T>[]
): GroupedRow<T>[] {
  return groups.flatMap((g) => [
    { kind: "header" as const, key: `header-${g.key}`, label: g.label },
    ...g.items.map((data, i) => ({
      kind: "item" as const,
      key: `${g.key}-${i}`,
      data,
      index: i,
      isLastInGroup: i === g.items.length - 1,
    })),
  ]);
}
