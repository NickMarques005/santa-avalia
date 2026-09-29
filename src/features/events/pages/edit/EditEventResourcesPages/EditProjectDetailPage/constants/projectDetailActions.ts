import { LuCopy, LuArchive, LuLibrary, LuFileText, LuTriangleAlert, LuUnlink } from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

// Ações específicas do projeto, além de Publicar/Editar/Excluir (que ficam
// como botões diretos na row de controles) — dropdown "Mais ações" da
// página de detalhe.
export type ProjectDetailActionValue =
  | "duplicate"
  | "archive"
  | "attachDisciplines"
  | "linkForms"
  | "unlinkAllResources"
  | "emergencyUnpublish";

export interface GetProjectDetailActionsOptions {
  // Só aparece quando o projeto está publicado E o usuário atual é
  // organizador/admin (RDN de Projetos seção 2 — ação de risco elevado,
  // nunca botão principal).
  canEmergencyUnpublish?: boolean;
  // Habilita "Desvincular todos os recursos" — precisa de ao menos 1
  // disciplina ou formulário vinculado pra fazer sentido (ver
  // handleUnlinkAllResources em useProjectDetailActions).
  hasLinkedResources?: boolean;
}

export function getProjectDetailActions(
  options?: GetProjectDetailActionsOptions,
): ActionDropdownOption<ProjectDetailActionValue>[] {
  const actions: ActionDropdownOption<ProjectDetailActionValue>[] = [
    { label: "Duplicar", value: "duplicate", icon: LuCopy },
    { label: "Arquivar", value: "archive", icon: LuArchive, hasBottomDivider: true },
    { label: "Anexar disciplinas", value: "attachDisciplines", icon: LuLibrary },
    { label: "Vincular formulários", value: "linkForms", icon: LuFileText, hasBottomDivider: true },
    {
      label: "Desvincular todos os recursos",
      value: "unlinkAllResources",
      icon: LuUnlink,
      variant: "danger",
      disabled: !options?.hasLinkedResources,
      hasBottomDivider: !!options?.canEmergencyUnpublish,
    },
  ];

  if (options?.canEmergencyUnpublish) {
    actions.push({
      label: "Despublicar de emergência",
      value: "emergencyUnpublish",
      icon: LuTriangleAlert,
      variant: "danger",
    });
  }

  return actions;
}
