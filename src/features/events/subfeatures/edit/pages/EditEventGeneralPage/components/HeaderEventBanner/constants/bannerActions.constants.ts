import {
  LuChartBar,
  LuClipboardList,
  LuFilePlus2,
  LuFolderOpen,
  LuUserPlus,
} from "react-icons/lu";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

// Só ações de criação de conteúdo (recursos) — editar evento, compartilhar e
// duplicar já têm lugar certo no CurrentEventEditHeader (persistente em todas as
// abas) e no dropdown "Mais ações"/Gestão, então não duplicam aqui.
export type BannerResourceAction =
  | "add_resource"
  | "create_form"
  | "invite_member"
  | "create_task"
  | "generate_report";

export const BANNER_RESOURCE_ACTIONS: ActionDropdownOption<BannerResourceAction>[] = [
  { label: "Adicionar recurso", value: "add_resource", icon: LuFolderOpen },
  { label: "Criar formulário", value: "create_form", icon: LuFilePlus2 },
  { label: "Convidar membro", value: "invite_member", icon: LuUserPlus },
  { label: "Criar tarefa", value: "create_task", icon: LuClipboardList },
  { label: "Gerar relatório", value: "generate_report", icon: LuChartBar },
];
