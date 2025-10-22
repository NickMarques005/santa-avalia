export interface Discipline {
  id: string;
  name: string;
  description?: string;
  isTemplate?: boolean;
}

export interface CompactDisciplineView {
  id: string;
  name: string;
}