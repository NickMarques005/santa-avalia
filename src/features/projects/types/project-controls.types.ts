export type ProjectSortType =
  | "dateDesc"   // mais recente primeiro (default)
  | "dateAsc"    // mais antigo primeiro
  | "nameAsc"    // A → Z
  | "nameDesc"   // Z → A
  | "gradeDesc"  // maior nota primeiro
  | "gradeAsc";  // menor nota primeiro