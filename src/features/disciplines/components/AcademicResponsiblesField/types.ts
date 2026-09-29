import { AcademicResponsible } from "@/features/disciplines/types/discipline.types";

export interface AcademicResponsiblesFieldProps {
  value: AcademicResponsible[];
  onChange: (next: AcademicResponsible[]) => void;
}
