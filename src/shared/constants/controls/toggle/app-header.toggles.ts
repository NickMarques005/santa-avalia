import { ToggleMenuItem } from "@/shared/types/components/toggle.types";
import {
  createAccountToggleItem,
  createIconToggleItem,
} from "../../builders/header.builder";

/**
 * Toggles padrão do AppHeader
 */
import { LuBell, LuGlobe, LuMessageSquareText } from "react-icons/lu";

export const appHeaderToggleItems: ToggleMenuItem[] = [
  createIconToggleItem({
    key: "notifications",
    icon: LuBell,
    ariaLabel: "Notificações",
    variant: "default",
    hidden: false,
    iconSize: 20
  }),
  createIconToggleItem({
    key: "chat",
    icon: LuMessageSquareText,
    ariaLabel: "Mensagens",
    variant: "default",
    hidden: false,
    iconSize: 20
  }),
  createIconToggleItem({
    key: "public",
    icon: LuGlobe,
    ariaLabel: "Área Pública",
    variant: "default",
    hidden: false,
    iconSize: 20
  }),
  createAccountToggleItem({
    key: "account",
    useCompact: false, // será sobrescrito pelo prop useCompact do container
  }),
];

/**
 * Variante compacta dos toggles
 */
export const appHeaderToggleItemsCompact: ToggleMenuItem[] =
  appHeaderToggleItems.map((item) =>
    item.type === "icon"
      ? {
          ...item,
          iconSize: 18,
        } // ícones menores
      : item,
  );

/**
 * Helper para filtrar itens baseado em visibilidade
 */
export const getVisibleToggleItems = (
  items: ToggleMenuItem[],
): ToggleMenuItem[] => {
  return items.filter((item) => {
    // Se é ícone e está marcado como hidden, filtra
    if (item.type === "icon" && item.hidden) {
      return false;
    }
    return true;
  });
};
