import { LuFolderOpen, LuPencil, LuCopy, LuTrash2 } from "react-icons/lu";
import { EditDisciplineItem } from "@/features/events/types/edit/discipline/discipline.types";

export interface DisciplineItemActionHandlers {
  onOpenDiscipline?: (discipline: EditDisciplineItem) => void;
  onEditDiscipline?: (discipline: EditDisciplineItem) => void;
  onDuplicateDiscipline?: (discipline: EditDisciplineItem) => void;
  onDeleteDiscipline?: (discipline: EditDisciplineItem) => void;
}

// Estrutura de ações espelha o padrão de getProjectItemActions — mesmo
// shape de item (label/value/icon) consumido pelo ActionDropdown.
// Editar/duplicar/excluir são ações de gerenciamento — só aparecem pra quem
// tem canManageResources (organizador ou role com a permissão); "Ver
// projetos" é leitura, fica disponível pra qualquer um com acesso à aba.
export const getDisciplineItemActions = (
  discipline: EditDisciplineItem,
  canManageResources: boolean,
) => [
  { label: "Ver projetos", value: "open", icon: LuFolderOpen },
  ...(canManageResources
    ? [
        { label: "Editar", value: "edit", icon: LuPencil },
        { label: "Duplicar", value: "duplicate", icon: LuCopy },
        { label: "Excluir", value: "delete", icon: LuTrash2, danger: true },
      ]
    : []),
];

export const handleDisciplineItemAction = (
  value: string,
  discipline: EditDisciplineItem,
  handlers?: DisciplineItemActionHandlers,
) => {
  switch (value) {
    case "open":
      handlers?.onOpenDiscipline?.(discipline);
      break;
    case "edit":
      handlers?.onEditDiscipline?.(discipline);
      break;
    case "duplicate":
      handlers?.onDuplicateDiscipline?.(discipline);
      break;
    case "delete":
      handlers?.onDeleteDiscipline?.(discipline);
      break;
  }
};
