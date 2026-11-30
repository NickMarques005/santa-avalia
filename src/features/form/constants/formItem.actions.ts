import { CardActionItem } from "@/features/form/components/_cards/FormOverviewGridCard/types";
import { FormOverviewItem, isProjectFormItem, isSingleFormItem } from "@/features/form/types/form.item.types";
import { LuPencil, LuCopy, LuTrash2, LuArchive, LuLink, LuShare2, LuFilePlus2, LuLayoutTemplate, LuExternalLink, LuArchiveRestore } from "react-icons/lu";

export interface FormItemActionHandlers {
  onEdit?: (item: FormOverviewItem) => void;
  onDuplicate?: (item: FormOverviewItem) => void;
  onArchive?: (item: FormOverviewItem) => void;
  onRestore?: (item: FormOverviewItem) => void;
  onDelete?: (item: FormOverviewItem) => void;
  onLinkToProject?: (item: FormOverviewItem) => void;
  onViewInEvent?: (item: FormOverviewItem) => void;
  onShare?: (item: FormOverviewItem) => void;
  onCreateFormFromIt?: (item: FormOverviewItem) => void;
  onCreateTemplateFromIt?: (item: FormOverviewItem) => void;
}

// Monta as ações disponíveis pro item — "Vincular a projeto" só faz
// sentido pra formulário single ainda não vinculado, então nasce/some
// conforme o tipo do item, sem precisar de configuração externa. isOwner
// default true: todos os call sites atuais operam sobre recursos do
// próprio usuário (listagens "minhas") — só passa false explicitamente
// quem visualiza um form público/unlisted de outro dono (RDN-3G).
export function getFormItemActions(item: FormOverviewItem, isOwner = true): CardActionItem[] {
  if (!isOwner) {
    return getViewOnlyFormItemActions();
  }

  const actions: CardActionItem[] = [
    { label: "Editar", value: "edit", icon: LuPencil },
    { label: "Duplicar", value: "duplicate", icon: LuCopy },
  ];

  if (isSingleFormItem(item) && !item.eventId) {
    actions.push({ label: "Vincular a projeto", value: "link", icon: LuLink });
  }

  if (isProjectFormItem(item)) {
    actions.push({ label: "Ver no Evento", value: "view-in-event", icon: LuExternalLink });
  }

  // Separa visualmente Arquivar/Excluir do resto — a última ação antes
  // desse bloco (Duplicar ou Vincular a projeto, conforme o tipo do item)
  // ganha a divisória.
  actions[actions.length - 1] = {
    ...actions[actions.length - 1],
    hasBottomDivider: true,
  };

  // Arquivado volta para rascunho (nunca direto para publicado); encerrado não arquiva nem desarquiva.
  if (item.status === "archived") {
    actions.push({ label: "Desarquivar", value: "restore", icon: LuArchiveRestore });
  } else if (item.status === "draft" || item.status === "published") {
    actions.push({ label: "Arquivar", value: "archive", icon: LuArchive });
  }
  actions.push({
    label: "Mover para lixeira",
    value: "delete",
    icon: LuTrash2,
    variant: "danger",
  });

  return actions;
}

// Ações de quem visualiza um form público/unlisted de outro dono — nunca
// inclui editar/arquivar/excluir. Editar continua exclusivo do dono
// (RDN-3G).
export function getViewOnlyFormItemActions(): CardActionItem[] {
  return [
    { label: "Compartilhar", value: "share", icon: LuShare2 },
    { label: "Criar formulário a partir dele", value: "create-form-from-it", icon: LuFilePlus2 },
    { label: "Criar template a partir dele", value: "create-template-from-it", icon: LuLayoutTemplate },
  ];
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
    case "view-in-event":
      handlers.onViewInEvent?.(item);
      break;
    case "archive":
      handlers.onArchive?.(item);
      break;
    case "restore":
      handlers.onRestore?.(item);
      break;
    case "delete":
      handlers.onDelete?.(item);
      break;
    case "share":
      handlers.onShare?.(item);
      break;
    case "create-form-from-it":
      handlers.onCreateFormFromIt?.(item);
      break;
    case "create-template-from-it":
      handlers.onCreateTemplateFromIt?.(item);
      break;
    default:
      break;
  }
}
