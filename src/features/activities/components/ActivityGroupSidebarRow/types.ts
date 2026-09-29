import { ReactNode } from "react";

export interface ActivityGroupSidebarRowProps {
  sidebar: ReactNode;
  sidebarWidth: number;
  isLastInGroup: boolean;
  children: ReactNode;
}
