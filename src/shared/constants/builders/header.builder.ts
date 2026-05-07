import {
  IconToggleMenuItem,
  AccountToggleMenuItem
} from "@/shared/types/components/toggle.types";

/**
 * Builder para criar IconToggleMenuItem com defaults
 */
export const createIconToggleItem = (
  overrides?: Partial<IconToggleMenuItem>
): IconToggleMenuItem => ({
  type: "icon",
  key: "",
  icon: undefined,
  ariaLabel: "",
  hidden: false,
  ...overrides
});

/**
 * Builder para criar AccountToggleMenuItem com defaults
 */
export const createAccountToggleItem = (
  overrides?: Partial<AccountToggleMenuItem>
): AccountToggleMenuItem => ({
  type: "account",
  key: "",
  ...overrides
});