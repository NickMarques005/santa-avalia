export type DisciplineLinkageKey = "linked" | "unlinked";

export interface DisciplineLinkageConfig {
  key: DisciplineLinkageKey;
  label: string;
  color: string;
}

// Mesma paleta semântica usada no Checklist de Publicação (verde = estado
// completo/bom, cinza = pendência) — reaproveita o vocabulário de cor já
// estabelecido no resto do app em vez de inventar uma paleta nova.
export const DISCIPLINE_LINKAGE_CONFIG: Record<
  DisciplineLinkageKey,
  DisciplineLinkageConfig
> = {
  linked: { key: "linked", label: "Vinculadas", color: "#22c55e" },
  unlinked: { key: "unlinked", label: "Sem vínculo", color: "#d4d4d8" },
};

export const DISCIPLINE_LINKAGE_ORDER: DisciplineLinkageKey[] = [
  "linked",
  "unlinked",
];
