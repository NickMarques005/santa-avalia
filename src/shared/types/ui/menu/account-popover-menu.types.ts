import { IconType } from "react-icons";

export type AccountPopoverOptionKey = "profile" | "support" | "settings" | "logout";
export interface AccountPopoverOption {
  name: string;
  icon: IconType;
  key: AccountPopoverOptionKey;
  path?: string;
  hasDivider?: boolean;
}