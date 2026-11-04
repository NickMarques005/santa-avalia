import { IconType } from "react-icons";

export interface SettingsLinkRowProps {
  icon: IconType;
  title: string;
  description: string;
  to: string;
  actionLabel?: string;
}
