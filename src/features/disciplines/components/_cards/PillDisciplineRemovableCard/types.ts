import { DisciplineItem } from "@/features/disciplines/types/discipline.types";

// Usado tanto com Discipline completo quanto com o DisciplineCreate mais
// leve do wizard de criação de evento — só precisa de id/name/description/
// avatarUrl, por isso usa o shape reduzido DisciplineItem, não o domínio
// completo (que agora exige academicResponsibles).
export interface PillDisciplineRemovableCardProps {
  discipline: DisciplineItem;
  onRemove?: (discipline: DisciplineItem) => void;
  className?: string;
}