import { ReactNode } from "react";

export interface FormSimpleItemCardProps {
  id: string;
  title: string;
  formSnapshotUrl?: string;
  questionsCount?: number;
  className?: string;
  formIcon?: string | ReactNode;
}
