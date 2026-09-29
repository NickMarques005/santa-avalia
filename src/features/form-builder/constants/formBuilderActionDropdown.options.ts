import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormBuilderActionType } from "@/features/form-builder/types/form-builder-actions.types";
import { LuCopy, LuKeyboard, LuPrinter, LuTrash2, LuArchive, LuLink, LuShare2, LuCopyPlus, LuFilePlus2, LuLayoutTemplate, LuGitBranch, LuDownload, LuPalette, LuEye } from "react-icons/lu";
import { TbWeight, TbAdjustmentsHorizontal } from "react-icons/tb";
export const formBuilderActionDropdownOptions: ActionDropdownOption<FormBuilderActionType>[] = [{
  value: "copy",
  label: "Fazer uma Cópia",
  icon: LuCopy
}, {
  value: "print",
  label: "Imprimir",
  icon: LuPrinter
}, {
  value: "export",
  label: "Exportar formulário",
  icon: LuDownload,
  hasBottomDivider: true
}, {
  value: "shortcuts",
  label: "Atalhos do teclado",
  icon: LuKeyboard
}];

/**
 * Opções de Arquivar/Excluir — só pra forms `type:"single"` (o dono
 * individual tem controle total sobre o ciclo de vida). Forms
 * `type:"event"` não têm dono individual, e removê-los daqui evita que
 * qualquer colaborador com acesso de edição apague o form do evento
 * inteiro sem querer (ver `CurrentFormAccessGate`). Renderizadas juntas,
 * no fim do dropdown, como zona de risco (RDN pedido pelo usuário —
 * excluir/arquivar formulário avulso pelo próprio Form Builder).
 */
export const archiveActionOption: ActionDropdownOption<FormBuilderActionType> = {
  value: "archive",
  label: "Arquivar",
  icon: LuArchive
};

export const trashActionOption: ActionDropdownOption<FormBuilderActionType> = {
  value: "trash",
  label: "Mover para lixeira",
  icon: LuTrash2,
  variant: "danger"
};

/**
 * Personalizar tema e Preview — no header ficam como botões próprios; em
 * telas is-mobile-large-down entram no dropdown pra abrir espaço pras ações
 * de undo/redo/publicar sem precisar quebrar o header em coluna.
 */
export const themeActionOption: ActionDropdownOption<FormBuilderActionType> = {
  value: "theme",
  label: "Personalizar Tema",
  icon: LuPalette
};

export const previewActionOption: ActionDropdownOption<FormBuilderActionType> = {
  value: "preview",
  label: "Preview",
  icon: LuEye
};

/**
 * Opção de scoring (renderizada condicionalmente)
 */
export const scoringActionOption: ActionDropdownOption<FormBuilderActionType> = {
  value: "scoring",
  label: "Critérios e Pesos",
  icon: TbWeight
};

/**
 * Opção do painel centralizado de gerenciamento de pesos por item
 * (seções/questões pontuáveis), renderizada condicionalmente junto de
 * `scoringActionOption` (só faz sentido com o scoring habilitado).
 */
export const weightsOverviewActionOption: ActionDropdownOption<FormBuilderActionType> = {
  value: "weights-overview",
  label: "Gerenciar Pesos",
  icon: TbAdjustmentsHorizontal
};

/**
 * Opção de histórico de versões restauráveis. Ver
 * `form-builder-version.types.ts`.
 */
export const versionsActionOption: ActionDropdownOption<FormBuilderActionType> = {
  value: "versions",
  label: "Histórico de versões",
  icon: LuGitBranch
};

/**
 * Opção de link de visualização — só pra forms `type:"single"` (renderizada
 * condicionalmente, ver `progress/rdns/RDN - prompt-single-form-view-link.md`).
 */
export const shareLinkActionOption: ActionDropdownOption<FormBuilderActionType> = {
  value: "share-link",
  label: "Link de visualização",
  icon: LuLink
};

/**
 * Ações de quem visualiza o form sem ser o dono (ViewFormStructure) —
 * renderizadas no mesmo ActionDropdown do header no lugar das ações de
 * dono, nunca junto com elas.
 */
export const viewerShareActionOption: ActionDropdownOption<FormBuilderActionType> = {
  value: "share",
  label: "Compartilhar",
  icon: LuShare2
};

export const viewerCreateFromItActionOption: ActionDropdownOption<FormBuilderActionType> = {
  value: "create-from-it",
  label: "Criar a partir dele",
  icon: LuCopyPlus,
  submenu: [{
    value: "duplicate-form",
    label: "Criar formulário a partir dele",
    icon: LuFilePlus2
  }, {
    value: "create-template",
    label: "Criar template a partir dele",
    icon: LuLayoutTemplate
  }]
};

export const viewFormActionDropdownOptions: ActionDropdownOption<FormBuilderActionType>[] = [
  viewerShareActionOption,
  viewerCreateFromItActionOption,
];