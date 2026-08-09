import { ToggleMenuItem } from "@/shared/types/components/toggle.types";
import {
  createAccountToggleItem,
  createIconToggleItem,
} from "../../builders/header.builder";
import { LuBell } from "react-icons/lu";

export const defaultGhostHeaderToggleItems: ToggleMenuItem[] = [
  createIconToggleItem({
    key: "notifications",
    icon: LuBell,
    ariaLabel: "Notificações",
    variant: "ghost",
  }),
  createAccountToggleItem({
    key: "account",
  }),
];

export const defaultSolidHeaderToggleItems: ToggleMenuItem[] = [
  createIconToggleItem({
    key: "notifications",
    icon: LuBell,
    ariaLabel: "Notificações",
    variant: "ghost",
  }),
  createAccountToggleItem({
    key: "account",
  }),
];
