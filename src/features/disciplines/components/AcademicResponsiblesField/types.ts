import { AcademicResponsible } from "@/shared/types/discipline/discipline.types";

export interface AcademicResponsiblesFieldProps {
  value: AcademicResponsible[];
  onChange: (next: AcademicResponsible[]) => void;
}
