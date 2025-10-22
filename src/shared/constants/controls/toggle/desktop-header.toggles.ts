import { ToggleMenuItem } from "@/shared/types/components/toggle.types";
import { createAccountToggleItem, createIconToggleItem } from "../../builders/header.builder";

export const desktopPageHeaderToggleItems: ToggleMenuItem[] = [
  createIconToggleItem({
    key: "notifications",
    icon: "LuBell",
    ariaLabel: "Notificações",
    variant: "ghost",
  }),
  createIconToggleItem({
    key: "chat",
    icon: "LuMessageSquareText",
    ariaLabel: "Mensagens",
    variant: "ghost",
  }),
  createIconToggleItem({
    key: "app",
    icon: "MdLayers",
    ariaLabel: "Explorar",
    variant: "ghost",
  }),
  createAccountToggleItem({
    key: "account",
  }),
];