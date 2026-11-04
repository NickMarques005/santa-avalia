import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import { FaBell, FaCircleInfo, FaEnvelope, FaFileContract, FaLock, FaUser, FaUserGear, FaFileLines } from "react-icons/fa6";
import { FaLaptopCode } from "react-icons/fa";

export const settingsSidebarOptions: SidebarStructure[] = [{
  title: "Perfil e Conta",
  items: [{
    label: "Perfil",
    path: CompleteSettingsPaths.PROFILE,
    icon: FaUser
  }, {
    label: "Conta",
    path: CompleteSettingsPaths.ACCOUNT_MANAGEMENT,
    icon: FaUserGear
  }, {
    label: "Métodos de Login",
    path: CompleteSettingsPaths.LOGIN_METHODS,
    icon: FaEnvelope
  }]
}, {
  title: "Autenticação",
  items: [{
    label: "Senha e Segurança",
    path: CompleteSettingsPaths.AUTHENTICATION,
    icon: FaLock
  }, {
    label: "Sessões",
    path: CompleteSettingsPaths.SESSIONS,
    icon: FaLaptopCode
  }]
}, {
  title: "Preferências",
  items: [{
    label: "Notificações",
    path: CompleteSettingsPaths.NOTIFICATIONS,
    icon: FaBell
  }, {
    label: "Form Builder",
    path: CompleteSettingsPaths.FORM_BUILDER,
    icon: FaFileLines
  }]
}, {
  title: "Suporte",
  items: [{
    label: "Ajuda",
    path: CompleteSettingsPaths.HELP,
    icon: FaCircleInfo
  }, {
    label: "Termos & Privacidade",
    path: CompleteSettingsPaths.LEGAL,
    icon: FaFileContract
  }]
}];