import { AccountPopoverOption } from "@/shared/types/ui/menu/account-popover-menu.types";
import { LuCircleUserRound } from "react-icons/lu";
import { GoQuestion } from "react-icons/go";
import { RiSettingsLine } from "react-icons/ri";
import { MdLogout } from "react-icons/md";
import { CompleteAppPaths } from "@/shared/constants/paths/app/appPaths";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { ProfilePaths } from "@/shared/constants/paths/main/profilePaths";

export const accountPopoverOptions: AccountPopoverOption[] = [
  {
    name: "Ver Perfil",
    icon: LuCircleUserRound,
    key: "profile",
    path: ProfilePaths.ROOT
  },
  {
    name: "Suporte",
    icon: GoQuestion,
    key: "support",
    path: MainPaths.HELP,
  },
  {
    name: "Configurações",
    icon: RiSettingsLine,
    key: "settings",
    path: CompleteAppPaths.SETTINGS,
  },
  {
    name: "Sair da Conta",
    icon: MdLogout,
    key: "logout",
    hasDivider: true
  },
];