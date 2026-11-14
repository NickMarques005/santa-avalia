import type { ReactNode } from "react";

export interface BinUsersHeaderProps {
  title?: string;
  subtitle?: string;
  iconNode?: ReactNode;
  deletedUsers?: number;
}