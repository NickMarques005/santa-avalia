import { Location } from "react-router-dom";

export interface DesktopSidebarContextType {
  rtl: boolean;
  collapsed: boolean;
  desktopLocation: Location;
  handleToggleSidebarCollapse: () => void;
  handleToggleSidebarRtl: () => void;
}