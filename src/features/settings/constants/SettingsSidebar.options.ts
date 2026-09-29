import { SidebarStructure } from "@/shared/types/components/sidebar.types";
import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import { FaBell, FaChartLine, FaCircleInfo, FaEnvelope, FaFileContract, FaLock, FaPalette, FaShieldHalved, FaUser, FaUserGear, FaFileLines } from "react-icons/fa6";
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
    label: "Segurança de Acesso",
    path: CompleteSettingsPaths.SECURITY,
    icon: FaShieldHalved
  }, {
    label: "Senha",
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
  }, {
    label: "Monitoramento",
    path: CompleteSettingsPaths.MONITORING,
    icon: FaChartLine
  }, {
    label: "Tema",
    path: CompleteSettingsPaths.THEME,
    icon: FaPalette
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