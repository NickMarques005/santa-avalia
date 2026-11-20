import React, { useState } from "react";
import { LuFileUp, LuGraduationCap, LuPlus } from "react-icons/lu";
import ImportResourcesFloatingPanel from "@/features/resource-import/components/ImportResourcesFloatingPanel";
import { TbCubePlus } from "react-icons/tb";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { CreateDisciplinesPanelBody } from "@/features/events/components/CreateEventDisciplineFloatingPanel/CreateEventDisciplineFloatingPanel";
import { AddDisciplineTemplatesPanelBody } from "@/features/events/components/AddDisciplineTemplatesFloatingPanel/AddDisciplineTemplatesFloatingPanel";
import PresentationResourceDisciplineItem from "./components/PresentationResourceDisciplineItem";
import PresentationDisciplineEditPanelBody from "./components/PresentationDisciplineEditPanelBody";
import PresentationDisciplineProjectsPanelBody from "./components/PresentationDisciplineProjectsPanelBody";
import { usePresentationDisciplineActions } from "./hooks/usePresentationDisciplineActions";
import type { PresentationResourceDisciplineSectionProps } from "./types";
import styles from "./PresentationResourceDisciplineSection.module.scss";

// Disciplinas próprias da apresentação — mesmo modelo e mesmos painéis do evento (criar do zero, a partir de
// templates, editar). Template vira cópia: editar aqui nunca mexe no catálogo.
const PresentationResourceDisciplineSection: React.FC<
  PresentationResourceDisciplineSectionProps
> = ({ presentation, projects, canEdit, id, className }) => {
  const disciplines = presentation.disciplines ?? [];
  const actions = usePresentationDisciplineActions(presentation.id);
  const { panel } = actions;
  const [isImportOpen, setIsImportOpen] = useState(false);
  const projectCountOf = (disciplineId: string) =>
    projects.filter((p) => p.disciplineIds?.includes(disciplineId)).length;

  return (
    <CustomWrapper id={id} fullHeight={false} className={className}>
      <ContentSection
        title="Disciplinas"
        description="Disciplinas a que a apresentação pertence. Crie do zero ou a partir de um template — a cópia é só desta apresentação."
        headerSmallContent={
          canEdit ? (
            <div className={styles.headerActions}>
              <Button
                size="sm"
                variant="outline"
                scheme="neutral"
                leftIcon={TbCubePlus}
                onClick={actions.openTemplates}
              >
                Usar template
              </Button>
              <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuFileUp} onClick={() => setIsImportOpen(true)}>
                Importar CSV
              </Button>
              <Button
                size="sm"
                variant="outline"
                scheme="neutral"
                leftIcon={LuPlus}
                onClick={actions.openCreate}
              >
                Nova disciplina
              </Button>
            </div>
          ) : undefined
        }
      >
        {disciplines.length === 0 ? (
          <EmptyStateFallback
            icon={<LuGraduationCap size={28} color="#bcc7d4" />}
            title="Nenhuma disciplina ainda."
            description={
              canEdit
                ? "Crie uma disciplina ou use um template da biblioteca."
                : undefined
            }
            size="small"
            variant="minimal"
          />
        ) : (
          <ul className={styles.list}>
            {disciplines.map((discipline) => (
              <PresentationResourceDisciplineItem
                key={discipline.id}
                discipline={discipline}
                canEdit={canEdit}
                projectCount={projectCountOf(discipline.id)}
                onEdit={actions.openEdit}
                onRemove={actions.requestDelete}
                onLinkProjects={actions.openLinkProjects}
                onUnlinkAll={actions.requestUnlinkAll}
              />
            ))}
          </ul>
        )}
      </ContentSection>

      <ImportResourcesFloatingPanel
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        kind="disciplines"
        owner={{ type: "presentation", presentationId: presentation.id }}
        existingNames={disciplines.map((d) => d.name)}
      />
      <BaseFloatingPanel
        isOpen={!!panel}
        onClose={actions.closePanel}
        height="100%"
        size="md"
        overflow="hidden"
      >
        {panel?.kind === "create" && (
          <CreateDisciplinesPanelBody
            key="create"
            eventId={null}
            onClose={actions.closePanel}
            target={actions.createTarget}
          />
        )}
        {panel?.kind === "templates" && (
          <AddDisciplineTemplatesPanelBody
            key="templates"
            eventId={null}
            onClose={actions.closePanel}
            target={actions.createTarget}
          />
        )}
        {panel?.kind === "edit" && (
          <PresentationDisciplineEditPanelBody
            key={panel.discipline.id}
            presentationId={presentation.id}
            discipline={panel.discipline}
            onClose={actions.closePanel}
          />
        )}
        {panel?.kind === "link-projects" && (
          <PresentationDisciplineProjectsPanelBody
            key={panel.discipline.id}
            discipline={panel.discipline}
            projects={projects}
            isSaving={actions.isSavingProjects}
            onSave={actions.saveProjects}
            onClose={actions.closePanel}
          />
        )}
      </BaseFloatingPanel>

      <ConfirmationFloatingPanel
        isOpen={!!actions.toDelete}
        onClose={actions.cancelDelete}
        onConfirm={actions.confirmDelete}
        isLoading={actions.isDeleting}
        title="Remover disciplina?"
        description={`${actions.toDelete?.name ?? "A disciplina"} sai desta apresentação. O template de origem, se houver, continua na biblioteca.`}
        confirmText="Remover"
        danger
      />

      <ConfirmationFloatingPanel
        isOpen={!!actions.toUnlinkAll}
        onClose={actions.cancelUnlinkAll}
        onConfirm={actions.confirmUnlinkAll}
        isLoading={actions.isSavingProjects}
        title="Desvincular todos os projetos?"
        description={`${actions.toUnlinkAll?.name ?? "A disciplina"} deixa de estar vinculada a todos os projetos da apresentação. A disciplina continua na apresentação.`}
        confirmText="Desvincular"
        danger
      />
    </CustomWrapper>
  );
};

export default PresentationResourceDisciplineSection;
