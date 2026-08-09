import { CardActionItem } from "@/features/form/components/_cards/ProjectFormsGridCard/types";
import { FormOverviewItem, isSingleFormItem } from "@/features/form/types/form.item.types";
import { LuPencil, LuCopy, LuTrash2, LuArchive, LuLink } from "react-icons/lu";

export interface FormItemActionHandlers {
  onEdit?: (item: FormOverviewItem) => void;
  onDuplicate?: (item: FormOverviewItem) => void;
  onArchive?: (item: FormOverviewItem) => void;
  onDelete?: (item: FormOverviewItem) => void;
  onLinkToProject?: (item: FormOverviewItem) => void;
}

// Monta as ações disponíveis pro item — "Vincular a projeto" só faz
// sentido pra formulário single ainda não vinculado, então nasce/some
// conforme o tipo do item, sem precisar de configuração externa.
export function getFormItemActions(item: FormOverviewItem): CardActionItem[] {
  const actions: CardActionItem[] = [
    { label: "Editar", value: "edit", icon: LuPencil },
    { label: "Duplicar", value: "duplicate", icon: LuCopy },
  ];

  if (isSingleFormItem(item) && !item.eventId) {
    actions.push({ label: "Vincular a projeto", value: "link", icon: LuLink });
  }

  actions.push({ label: "Arquivar", value: "archive", icon: LuArchive });
  actions.push({
    label: "Excluir",
    value: "delete",
    icon: LuTrash2,
    danger: true,
  });

  return actions;
}

export function handleFormItemAction(
  value: string,
  item: FormOverviewItem,
  handlers: FormItemActionHandlers,
): void {
  switch (value) {
    case "edit":
      handlers.onEdit?.(item);
      break;
    case "duplicate":
      handlers.onDuplicate?.(item);
      break;
    case "link":
      handlers.onLinkToProject?.(item);
      break;
    case "archive":
      handlers.onArchive?.(item);
      break;
    case "delete":
      handlers.onDelete?.(item);
      break;
    default:
      break;
  }
}
