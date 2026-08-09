// src/features/desktop/.../constants/createEventFieldTabMap.ts
import { CreateEventTabType } from "@/shared/constants/options/tabs/event/createEventTab.options";

// Mapa mínimo: só os campos que hoje têm validação required/bloqueante
// precisam estar aqui. name é o único required no momento (basicInfoSchema).
// Ao adicionar novo campo required em outra seção, adicionar sua entrada
// aqui — sem isso, focusField cai no fallback "general" e pode navegar
// para a tab errada.
const FIELD_TAB_MAP: Record<string, CreateEventTabType> = {
  name: "general",
};

const DEFAULT_TAB: CreateEventTabType = "general";

export function resolveTabForFieldPath(fieldPath: string): CreateEventTabType {
  // match exato primeiro (campos de topo, como "name")
  if (FIELD_TAB_MAP[fieldPath]) return FIELD_TAB_MAP[fieldPath];

  // fallback por prefixo, para paths aninhados futuros (ex: "period.startDate")
  const prefixMatch = Object.keys(FIELD_TAB_MAP).find((key) =>
    fieldPath.startsWith(`${key}.`),
  );
  if (prefixMatch) return FIELD_TAB_MAP[prefixMatch];

  return DEFAULT_TAB;
}