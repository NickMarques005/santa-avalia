import { LuCopy, LuFolderPlus, LuArchive, LuUnlink } from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

// Publicar/Despublicar/Restaurar/Abrir no construtor/Editar informações/
// Excluir viram botões diretos na row de controles (a transição de status
// certa depende de form.status — ver FormDetailHeader). "Mais ações" só
// guarda o que não depende de status ou é secundário demais pra um botão
// próprio.
export type FormDetailActionValue =
  | "duplicate"
  | "alterLinkedProjects"
  | "archive"
  | "unlinkAllProjects";

export interface GetFormDetailActionsOptions {
  hasLinkedProjects: boolean;
  // "Arquivar" só é uma transição válida a partir de published (ver
  // useFormDetailActions/handleArchive) — desabilitado fora desse status em
  // vez de escondido, pra deixar claro que a ação existe mas não se aplica.
  canArchive: boolean;
}

export function getFormDetailActions({
  hasLinkedProjects,
  canArchive,
}: GetFormDetailActionsOptions): ActionDropdownOption<FormDetailActionValue>[] {
  return [
    { label: "Duplicar", value: "duplicate", icon: LuCopy, hasBottomDivider: true },
    { label: "Alterar vinculações", value: "alterLinkedProjects", icon: LuFolderPlus, hasBottomDivider: true },
    {
      label: "Arquivar",
      value: "archive",
      icon: LuArchive,
      disabled: !canArchive,
      hasBottomDivider: true,
    },
    {
      label: "Desvincular todos os projetos",
      value: "unlinkAllProjects",
      icon: LuUnlink,
      variant: "danger",
      disabled: !hasLinkedProjects,
    },
  ];
}
