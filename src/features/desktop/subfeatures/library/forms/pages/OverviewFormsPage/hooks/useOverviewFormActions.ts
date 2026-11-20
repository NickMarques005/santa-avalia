// useOverviewFormActions.ts
import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LuCopy } from "react-icons/lu";
import {
  getFormItemActions,
  handleFormItemAction,
} from "@/features/form/constants/formItem.actions";
import { FormOverviewItem, isProjectFormItem } from "@/features/form/types/form.item.types";
import { useDuplicateMyForm } from "@/features/form/services/useDuplicateMyForm.api";
import { useLinkFormToEvents } from "@/features/form/contexts/LinkFormToEventsContext";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useFormBuilderNavigation } from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import { buildFormDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { useUser } from "@/app/contexts/global/user/UserContext";

interface UseOverviewFormActionsOptions {
  onRemoveItem: (id: string) => void;
  onArchiveItem: (id: string) => void;
  onRestoreItem: (item: FormOverviewItem) => void;
}

// Alvo mínimo de navegação — cobre tanto FormOverviewItem (grid) quanto
// RecentFormItemData (slider "Editados recentemente"), que não carrega o
// item completo, só o suficiente pra abrir (RDN-3G)
interface OpenableFormTarget {
  id: string;
}

export function useOverviewFormActions({
  onRemoveItem,
  onArchiveItem,
  onRestoreItem,
}: UseOverviewFormActionsOptions) {
  const { success, error } = useRequestToast();
  const navigate = useNavigate();
  const { navigateToBuildFormRoot } = useFormBuilderNavigation();
  const duplicateMutation = useDuplicateMyForm();
  const linkFormToEvents = useLinkFormToEvents();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const { user } = useUser();

  // "Todos" mistura forms `single` de outros donos (só público+publicado,
  // ver listMyFormsService) com os próprios — ações de edição (editar/
  // duplicar/vincular/arquivar/excluir) só fazem sentido pro dono, então o
  // menu some por completo pra quem não é (RDN-3G). Abrir o card ainda
  // funciona: a rota do Form Builder já resolve pro modo somente-leitura
  // sozinha (CurrentFormAccessGate), com as próprias ações de "não-dono".
  // Forms `type:"event"` não têm "dono" individual — permissão já é
  // resolvida por participação no evento (eventIds do próprio requester),
  // então nunca são restringidos aqui.
  const isOwnedByCurrentUser = useCallback(
    (item: FormOverviewItem) =>
      isProjectFormItem(item) || (!!user && item.createdBy?.id === user.id),
    [user],
  );

  // Painel de "Editar informações" — mantém o último item aberto mesmo
  // depois de fechar (só troca ao abrir outro), pra não cortar a animação
  // de saída do RetractableSidebar (ver EditMyFormSidebarPanel).
  const [editTarget, setEditTarget] = useState<FormOverviewItem | null>(null);
  const [isEditPanelOpen, setIsEditPanelOpen] = useState(false);

  // Um form da listagem não tem "lugar próprio" pra abrir — a única forma
  // de trabalhar nele é pelo Form Builder, então clicar no card/linha
  // sempre navega pra lá (RDN-3G).
  const openItem = useCallback(
    (item: OpenableFormTarget) => {
      navigateToBuildFormRoot(item.id);
    },
    [navigateToBuildFormRoot],
  );

  const editItem = useCallback((item: FormOverviewItem) => {
    setEditTarget(item);
    setIsEditPanelOpen(true);
  }, []);

  const closeEditPanel = useCallback(() => setIsEditPanelOpen(false), []);

  const duplicateItem = useCallback(
    (item: FormOverviewItem) => {
      confirmAndRun(
        async () => {
          try {
            await duplicateMutation.mutateAsync({ formId: item.id });
            success(`Uma cópia de ${item.title} foi criada como rascunho`, "Formulário duplicado com sucesso");
          } catch (e) {
            error(e instanceof Error ? e.message : "Não foi possível duplicar o formulário.");
          }
        },
        {
          title: "Duplicar formulário?",
          description: `Uma cópia de "${item.title}" será criada como rascunho.`,
          confirmText: "Duplicar",
          cancelText: "Cancelar",
          icon: LuCopy,
        },
      );
    },
    [confirmAndRun, duplicateMutation, success, error],
  );

  const linkToProject = useCallback(
    (item: FormOverviewItem) => {
      linkFormToEvents.open(item.id);
    },
    [linkFormToEvents],
  );

  const viewInEvent = useCallback(
    (item: FormOverviewItem) => {
      if (!isProjectFormItem(item)) return;
      navigate(buildFormDetailPath(item.eventId, item.id));
    },
    [navigate],
  );

  const selectAction = useCallback(
    (value: string, item: FormOverviewItem) => {
      handleFormItemAction(value, item, {
        onEdit: editItem,
        onDuplicate: duplicateItem,
        onLinkToProject: linkToProject,
        onViewInEvent: viewInEvent,
        onArchive: (target) => onArchiveItem(target.id),
        onRestore: onRestoreItem,
        onDelete: (target) => onRemoveItem(target.id),
      });
    },
    [editItem, duplicateItem, linkToProject, viewInEvent, onArchiveItem, onRestoreItem, onRemoveItem],
  );

  const getActionsFor = useCallback(
    (item: FormOverviewItem) => (isOwnedByCurrentUser(item) ? getFormItemActions(item) : []),
    [isOwnedByCurrentUser],
  );

  return {
    openItem,
    editItem,
    duplicateItem,
    linkToProject,
    viewInEvent,
    selectAction,
    getActionsFor,
    editTarget,
    isEditPanelOpen,
    closeEditPanel,
    confirmationProps,
  };
}
