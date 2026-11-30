import { EditEventInfoTabType } from "./editEventInfoTab.options";

// Mapa mínimo — só campos com validação bloqueante/required precisam estar
// aqui. Sem entrada, focusField cai no fallback "basic" (ver DEFAULT_TAB).
const FIELD_TAB_MAP: Record<string, EditEventInfoTabType> = {
  name: "basic",
  shortDescription: "basic",
  description: "basic",
  imageUrl: "basic",
  imageId: "basic",
  period: "period",
  locationName: "location",
  address: "location",
  latitude: "location",
  longitude: "location",
};

const DEFAULT_TAB: EditEventInfoTabType = "basic";

export function resolveTabForFieldPath(fieldPath: string): EditEventInfoTabType {
  if (FIELD_TAB_MAP[fieldPath]) return FIELD_TAB_MAP[fieldPath];

  const prefixMatch = Object.keys(FIELD_TAB_MAP).find((key) =>
    fieldPath.startsWith(`${key}.`),
  );
  if (prefixMatch) return FIELD_TAB_MAP[prefixMatch];

  return DEFAULT_TAB;
}
