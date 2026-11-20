import { ReactNode } from "react";

export interface FormSimpleItemCardProps {
  id: string;
  title: string;
  formSnapshotUrl?: string;
  questionsCount?: number;
  className?: string;
  // Mostra o selo de template (cubo) sobre a miniatura.
  isTemplate?: boolean;
  formIcon?: ReactNode;
}
