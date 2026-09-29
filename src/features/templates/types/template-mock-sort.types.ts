// Sort local usado por Form/Report templates — ambos ainda mock/client-side
// nesta passada (fora de escopo, ver plano de templates). Discipline
// templates usam o sort real (backend-driven), ver
// constants/templateSortDropdown.options.ts, e não compartilham este tipo —
// esse é mais amplo de propósito (inclui "createdAt"/"updatedAt" soltos,
// que o real não usa mais).
export type LegacyTemplateSortType =
  | "createdAt"
  | "updatedAt"
  | "nameAsc"
  | "nameDesc"
  | "mostUsed";
