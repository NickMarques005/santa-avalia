import { AcademicResponsible } from "@/features/disciplines/types/discipline.types";

export interface EditDisciplineResponsiblesFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  disciplineId: string;
  eventId: string | null;
  initialResponsibles: AcademicResponsible[];
}
