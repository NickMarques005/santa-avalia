import { AcademicResponsible } from "@/shared/types/discipline/discipline.types";

export interface EditDisciplineResponsiblesFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  disciplineId: string;
  eventId: string | null;
  initialResponsibles: AcademicResponsible[];
}
