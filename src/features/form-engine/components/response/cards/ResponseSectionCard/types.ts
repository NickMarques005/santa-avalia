import { FormThemeColor } from "@/features/form/types/form-theme.types";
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