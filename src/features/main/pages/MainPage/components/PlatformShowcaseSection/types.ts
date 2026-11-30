import { IconType } from "react-icons";
import { ShowcaseTabId } from "../../constants/previewSlots";

export interface ShowcaseTab {
  id: ShowcaseTabId;
  label: string;
  icon: IconType;
  description: string;
  cta: {
    label: string;
    to: string;
  };
}

export interface PlatformShowcaseSectionProps {
  id?: string;
  activeTab: ShowcaseTabId;
  onTabChange: (tab: ShowcaseTabId) => void;
}
