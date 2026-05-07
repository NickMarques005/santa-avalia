import { FormThemeColor } from "@/shared/types/features/form/form-theme.types";
import { ReactNode } from "react";

export interface ResponseSectionCardProps {
  title?: string;
  description?: string;
  sectionNumber?: number;
  totalSections?: number;
  children: ReactNode;
  themeColor?: FormThemeColor;
  className?: string;
}