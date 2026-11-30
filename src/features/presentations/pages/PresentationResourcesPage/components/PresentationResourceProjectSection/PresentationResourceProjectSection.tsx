import React, { useMemo, useState } from "react";
import { LuFileUp, LuLink, LuPlus, LuRefreshCw } from "react-icons/lu";
import ImportResourcesFloatingPanel from "@/features/resource-import/components/ImportResourcesFloatingPanel";
import { TbFolderPlus } from "react-icons/tb";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import PresentationProjectFloatingPanel from "@/features/presentations/components/PresentationProjectFloatingPanel/PresentationProjectFloatingPanel";
import LinkPresentationFormFloatingPanel from "@/features/presentations/components/LinkPresentationFormFloatingPanel/LinkPresentationFormFloatingPanel";
import PresentationFormEvaluatorsFloatingPanel from "@/features/presentations/pages/PresentationResourcesPage/components/PresentationFormEvaluatorsFloatingPanel";
import { usePresentationOutlet } from "@/features/presentations/components/PresentationStructure/presentationOutlet";
import type { PresentationProject, PresentationProjectForm } from "@/features/presentations/types/presentation.types";
import PresentationResourceProjectItem from "./components/PresentationResourceProjectItem";
import PresentationProjectViewFloatingPanel from "./components/PresentationProjectViewFloatingPanel";
import { usePresentationProjectActions, type OutdatedPresentationForm } from "./hooks/usePresentationProjectActions";
import type { PresentationResourceProjectSectionProps } from "./types";
import styles from "./PresentationResourceProjectSection.module.scss";

// Projetos da apresentação, cada um com os formulários vinculados.
const PresentationResourceProjectSection: React.FC<PresentationResourceProjectSectionProps> = ({
  presentationId,
  projects,
  disciplines,
  isLoading,
  canEdit,
  canEditStructure,
  isDraft,
  id,
  className,
}) => {
  const actions = usePresentationProjectActions(presentationId);
  const { presentation } = usePresentationOutlet();
  // Quem avalia: a gestão designa até a apresentação encerrar (em andamento só tira quem não começou).
  const canEditEvaluators = canEdit && presentation.status !== "finished";
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [evaluatorsTarget, setEvaluatorsTarget] = useState<{ project: PresentationProject; formId: string } | null>(null);
  const targetForm: PresentationProjectForm | null =
    (evaluatorsTarget &&
      projects.find((p) => p.id === evaluatorsTarget.project.id)?.forms?.find((f) => f.id === evaluatorsTarget.formId)) ||
    null;
  const viewing = projects.find((p) => p.id === actions.viewingId) ?? null;

  // Em quantos projetos cada cópia está — o card do form mostra se ela é compartilhada.
  const formUsage = useMemo(() => {
    const usage: Record<string, number> = {};
    for (const project of projects) for (const form of project.forms ?? []) usage[form.id] = (usage[form.id] ?? 0) + 1;
    return usage;
  }, [projects]);

  // A cópia é uma por apresentação: o mesmo form desatualizado aparece em vários projetos, mas atualiza uma vez só.
  // Só entram os que dá para atualizar agora: origem publicada e editável por quem está vendo.
  const outdatedForms = useMemo(() => {
    const byId = new Map<string, OutdatedPresentationForm>();
    for (const project of projects) {
      for (const form of project.forms ?? []) {
        if (!form.outdated || !form.originAvailable || !form.canEditOrigin) continue;
        const entry = byId.get(form.id) ?? { id: form.id, title: form.title, projectCount: 0 };
        entry.projectCount += 1;
        byId.set(form.id, entry);
      }
    }
    return [...byId.values()];
  }, [projects]);

  return (
    <CustomWrapper id={id} fullHeight={false} className={className}>
      <ContentSection
        title="Projetos"
        description="Cada projeto precisa de ao menos um formulário para a apresentação poder começar."
        headerSmallContent={
          canEditStructure ? (
            <div className={styles.headerActions}>
              {outdatedForms.length > 0 && (
                <Button size="sm" variant="outline" scheme="warning" leftIcon={LuRefreshCw} onClick={() => actions.requestSync(outdatedForms)}>
                  Atualizar formulários ({outdatedForms.length})
                </Button>
              )}
              {projects.length > 1 && (
                <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuLink} onClick={() => actions.openLinkForm({ mode: "global" })}>
                  Vincular formulário
                </Button>
              )}
              <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuFileUp} onClick={() => setIsImportOpen(true)}>
                Importar CSV
              </Button>
              <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuPlus} onClick={actions.openCreate}>
                Novo projeto
              </Button>
            </div>
          ) : undefined
        }
      >
        {isLoading ? (
          <BaseLoader />
        ) : projects.length === 0 ? (
          <EmptyStateFallback
            icon={<TbFolderPlus />}
            title="Nenhum projeto ainda."
            description={canEditStructure ? "Adicione os projetos que vão se apresentar." : "Os projetos aparecem aqui quando forem adicionados."}
            size="small"
            variant="minimal"
          />
        ) : (
          <ul className={styles.list}>
            {projects.map((project) => (
              <PresentationResourceProjectItem
                key={project.id}
                project={project}
                formUsage={formUsage}
                canEdit={canEdit}
                canEditStructure={canEditStructure}
                canRemove={isDraft}
                isUnlinking={actions.isUnlinking}
                isSyncing={actions.isSyncing}
                onSyncForm={(formId) => actions.requestSync(outdatedForms.filter((f) => f.id === formId))}
                onView={actions.openView}
                onEdit={actions.openEdit}
                onRemove={actions.requestDelete}
                onLinkForm={(target) => actions.openLinkForm({ mode: "project", projectId: target.id })}
                onUnlinkForm={actions.unlinkForm}
                onEditFormEvaluators={
                  canEditEvaluators ? (target, formId) => setEvaluatorsTarget({ project: target, formId }) : undefined
                }
              />
            ))}
          </ul>
        )}
      </ContentSection>

      <ImportResourcesFloatingPanel
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        kind="projects"
        owner={{ type: "presentation", presentationId }}
        existingNames={projects.map((p) => p.name)}
        existingDisciplineNames={disciplines.map((d) => d.name)}
      />
      <PresentationProjectFloatingPanel
        presentationId={presentationId}
        isOpen={actions.projectPanel.open}
        project={actions.projectPanel.project}
        disciplines={disciplines}
        onClose={actions.closeProjectPanel}
      />
      <PresentationProjectViewFloatingPanel
        project={viewing}
        disciplines={disciplines}
        canEdit={canEdit}
        onEdit={actions.openEdit}
        onClose={actions.closeView}
      />
      <PresentationFormEvaluatorsFloatingPanel
        presentation={presentation}
        projectId={evaluatorsTarget?.project.id ?? ""}
        projectName={evaluatorsTarget?.project.name ?? ""}
        form={targetForm}
        onClose={() => setEvaluatorsTarget(null)}
      />
      <LinkPresentationFormFloatingPanel
        presentationId={presentationId}
        projects={projects}
        scope={actions.linkScope}
        onClose={actions.closeLinkForm}
      />
      <ConfirmationFloatingPanel
        isOpen={!!actions.toDelete}
        onClose={actions.cancelDelete}
        onConfirm={actions.confirmDelete}
        isLoading={actions.isDeleting}
        title="Remover projeto?"
        description={`O projeto ${actions.toDelete?.name ?? ""} e os vínculos de formulário dele serão removidos.`}
        confirmText="Remover"
        danger
      />
      <ConfirmationFloatingPanel
        isOpen={!!actions.syncTargets}
        onClose={actions.cancelSync}
        onConfirm={actions.confirmSync}
        isLoading={actions.isSyncing}
        title={actions.syncTargets?.length === 1 ? "Atualizar formulário?" : "Atualizar formulários?"}
        description={
          <>
            Eles passam para a versão atual da biblioteca em todos os projetos que os usam. Os pesos são mantidos.
            <ul className={styles.syncList}>
              {(actions.syncTargets ?? []).map((form) => (
                <li key={form.id}>
                  <strong>{form.title}</strong> · {form.projectCount} {form.projectCount === 1 ? "projeto" : "projetos"}
                </li>
              ))}
            </ul>
          </>
        }
        confirmText="Atualizar"
      />
    </CustomWrapper>
  );
};

export default PresentationResourceProjectSection;
