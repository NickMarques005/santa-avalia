import { ReactNode } from "react";

export interface HeaderCollaboratorsContainerProps {
  title: string;
  description?: string;
  rightContent?: ReactNode;
  className?: string;
}