import { useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { getErrorMessage } from "@/shared/utils/error/getErrorMessage";
import {
  useDeletePresentationProject,
  usePresentationProjectForm,
  useSyncPresentationForms,
} from "@/features/presentations/services/presentation.api";
import type { PresentationProject } from "@/features/presentations/types/presentation.types";
import type { LinkPresentationFormScope } from "@/features/presentations/components/LinkPresentationFormFloatingPanel/types";

/** Form desatualizado na apresentação (uma cópia, compartilhada pelos projetos que a usam). */
export interface OutdatedPresentationForm {
  id: string;
  title: string;
  projectCount: number;
}

const formsLabel = (n: number) => `${n} ${n === 1 ? "formulário" : "formulários"}`;

interface ProjectPanelState {
  open: boolean;
  project: PresentationProject | null;
}

// Painéis da seção de projetos (criar/editar, vincular formulário, remover) e as mutações que eles disparam.
export const usePresentationProjectActions = (presentationId: string) => {
  const { success, error } = useRequestToast();
  const [projectPanel, setProjectPanel] = useState<ProjectPanelState>({ open: false, project: null });
  const [linkScope, setLinkScope] = useState<LinkPresentationFormScope | null>(null);
  const [toDelete, setToDelete] = useState<PresentationProject | null>(null);
  const [viewingId, setViewingId] = useState<string | null>(null);
  const deleteMutation = useDeletePresentationProject();
  const formMutation = usePresentationProjectForm();
  const syncMutation = useSyncPresentationForms();
  const [syncTargets, setSyncTargets] = useState<OutdatedPresentationForm[] | null>(null);

  const openCreate = () => setProjectPanel({ open: true, project: null });
  const openEdit = (project: PresentationProject) => {
    setViewingId(null);
    setProjectPanel({ open: true, project });
  };
  const closeProjectPanel = () => setProjectPanel({ open: false, project: null });

  const confirmDelete = async () => {
    if (!toDelete) return;
    try {
      await deleteMutation.mutateAsync({ presentationId, projectId: toDelete.id });
      success(`O projeto ${toDelete.name} foi removido.`, "Projeto removido");
      setToDelete(null);
    } catch (e) {
      error(getErrorMessage(e, "Não foi possível remover o projeto."));
    }
  };

  const unlinkForm = async (project: PresentationProject, formId: string) => {
    try {
      await formMutation.mutateAsync({ presentationId, projectId: project.id, formId, action: "unlink" });
    } catch (e) {
      error(getErrorMessage(e, "Não foi possível desvincular o formulário."));
    }
  };

  const confirmSync = async () => {
    if (!syncTargets?.length) return;
    try {
      const response = await syncMutation.mutateAsync({ presentationId, formIds: syncTargets.map((f) => f.id) });
      const { updated = [], skipped = [] } = response.data ?? {};
      const titleOf = (id: string) => syncTargets.find((f) => f.id === id)?.title ?? "Formulário";
      const noPermission = skipped.filter((s) => s.reason === "no_edit_permission").map((s) => titleOf(s.formId));
      const unavailable = skipped.filter((s) => s.reason === "origin_unavailable").map((s) => titleOf(s.formId));

      if (updated.length) success(`${formsLabel(updated.length)} com a versão atual da biblioteca.`, "Formulários atualizados");
      if (noPermission.length) error(`Só quem edita o formulário de origem pode atualizar: ${noPermission.join(", ")}.`);
      if (unavailable.length) error(`A origem não está mais publicada na biblioteca: ${unavailable.join(", ")}.`);
      if (!updated.length && !noPermission.length && !unavailable.length) success("Os formulários já estavam atualizados.");
      setSyncTargets(null);
    } catch (e) {
      error(getErrorMessage(e, "Não foi possível atualizar os formulários."));
    }
  };

  return {
    syncTargets,
    requestSync: setSyncTargets,
    cancelSync: () => setSyncTargets(null),
    confirmSync,
    isSyncing: syncMutation.isPending,
    // Guarda o id (não o objeto) para o painel refletir o projeto atualizado depois de salvar.
    viewingId,
    openView: (project: PresentationProject) => setViewingId(project.id),
    closeView: () => setViewingId(null),
    projectPanel,
    openCreate,
    openEdit,
    closeProjectPanel,
    linkScope,
    openLinkForm: setLinkScope,
    closeLinkForm: () => setLinkScope(null),
    toDelete,
    requestDelete: setToDelete,
    cancelDelete: () => setToDelete(null),
    confirmDelete,
    isDeleting: deleteMutation.isPending,
    unlinkForm,
    isUnlinking: formMutation.isPending,
  };
};
