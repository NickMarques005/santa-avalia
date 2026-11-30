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
  // Projeto publicado congela vínculos de formulário, arquivar e excluir (backend recusa): cada ação
  // desabilitada mostra o motivo no próprio item do menu. Disciplinas seguem liberadas.
  archiveBlockedReason?: string;
  linkFormsBlockedReason?: string;
  // Nota em "Desvincular todos os recursos" (não desabilita — as disciplinas ainda saem).
  unlinkAllNote?: string;
}

export function getProjectDetailActions(
  options?: GetProjectDetailActionsOptions,
): ActionDropdownOption<ProjectDetailActionValue>[] {
  const actions: ActionDropdownOption<ProjectDetailActionValue>[] = [
    { label: "Duplicar", value: "duplicate", icon: LuCopy },
    {
      label: "Arquivar",
      value: "archive",
      icon: LuArchive,
      hasBottomDivider: true,
      disabled: !!options?.archiveBlockedReason,
      description: options?.archiveBlockedReason,
    },
    { label: "Anexar disciplinas", value: "attachDisciplines", icon: LuLibrary },
    {
      label: "Vincular formulários",
      value: "linkForms",
      icon: LuFileText,
      hasBottomDivider: true,
      disabled: !!options?.linkFormsBlockedReason,
      description: options?.linkFormsBlockedReason,
    },
    {
      label: "Desvincular todos os recursos",
      value: "unlinkAllResources",
      icon: LuUnlink,
      variant: "danger",
      disabled: !options?.hasLinkedResources,
      description: options?.unlinkAllNote,
      hasBottomDivider: !!options?.canEmergencyUnpublish,
    },
  ];

  if (options?.canEmergencyUnpublish) {
    actions.push({
      label: "Retirar do evento (emergência)",
      value: "emergencyUnpublish",
      icon: LuTriangleAlert,
      variant: "danger",
      description: "Despublica mesmo com avaliações iniciadas. As enviadas continuam contando.",
    });
  }

  return actions;
}
