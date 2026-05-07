import { ToggleMenuItem } from "@/shared/types/components/toggle.types";
import {
  createAccountToggleItem,
  createIconToggleItem,
} from "../../builders/header.builder";
import { LuBell, LuLayers, LuMessageSquareText } from "react-icons/lu";

export const desktopPageHeaderToggleItems: ToggleMenuItem[] = [
  createIconToggleItem({
    key: "notifications",
    icon: LuBell,
    ariaLabel: "Notificações",
    variant: "ghost",
    iconSize: 20,
  }),
  createIconToggleItem({
    key: "chat",
    icon: LuMessageSquareText,
    ariaLabel: "Mensagens",
    variant: "ghost",
    iconSize: 20,
  }),
  createIconToggleItem({
    key: "app",
    icon: LuLayers,
    ariaLabel: "Explorar",
    variant: "ghost",
    iconSize: 20,
  }),
  createAccountToggleItem({
    key: "account",
  }),
];
