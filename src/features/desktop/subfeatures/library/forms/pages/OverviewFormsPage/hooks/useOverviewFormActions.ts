// useOverviewFormActions.ts
import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LuArchiveRestore, LuCopy } from "react-icons/lu";
import { useRestoreManyMyForms } from "@/features/form/services/useRestoreManyMyForms.api";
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
  const restoreManyMutation = useRestoreManyMyForms();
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

  // Desarquivar vários: só forms individuais seus (o backend revalida cada um). Resolve com o resumo, ou
  // undefined se o diálogo for cancelado.
  const restoreManyItems = useCallback(
    (items: FormOverviewItem[]) => {
      if (items.length === 0) return Promise.resolve(undefined);

      return confirmAndRun(
        async () => {
          try {
            const response = await restoreManyMutation.mutateAsync({ formIds: items.map((item) => item.id) });
            const restored = response.data?.restored ?? [];
            const failed = response.data?.failed ?? [];

            if (restored.length > 0) {
              success(
                restored.length === 1
                  ? "1 formulário voltou a ser um rascunho"
                  : `${restored.length} formulários voltaram a ser rascunhos`,
                "Formulários desarquivados com sucesso",
              );
            }
            if (failed.length > 0) {
              const titleById = new Map(items.map((item) => [item.id, item.title]));
              const first = failed[0];
              const firstTitle = titleById.get(first.id) ?? "Formulário";
              error(
                failed.length === 1
                  ? `"${firstTitle}" não pôde ser desarquivado: ${first.reason}`
                  : `${failed.length} formulários não puderam ser desarquivados (ex.: "${firstTitle}": ${first.reason})`,
              );
            }

            return { failedCount: failed.length };
          } catch (e) {
            error(e instanceof Error && e.message ? e.message : "Não foi possível desarquivar os formulários selecionados.");
            return { failedCount: items.length };
          }
        },
        {
          title: "Desarquivar formulários selecionados?",
          description: `${items.length} formulário${items.length === 1 ? "" : "s"} ${
            items.length === 1 ? "voltará" : "voltarão"
          } como rascunho, com as respostas preservadas. Para aceitar respostas de novo, publique depois.`,
          confirmText: "Desarquivar",
          cancelText: "Cancelar",
          keepOpenWhileRunning: true,
          icon: LuArchiveRestore,
        },
      );
    },
    [confirmAndRun, restoreManyMutation, success, error],
  );

  return {
    isOwnedByCurrentUser,
    restoreManyItems,
    isRestoringMany: restoreManyMutation.isPending,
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
