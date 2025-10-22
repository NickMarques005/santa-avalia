export type AccountPopoverOptionKey = "profile" | "support" | "settings" | "logout";

export interface AccountPopoverOption {
  name: string;
  icon: string;
  key: AccountPopoverOptionKey;
}