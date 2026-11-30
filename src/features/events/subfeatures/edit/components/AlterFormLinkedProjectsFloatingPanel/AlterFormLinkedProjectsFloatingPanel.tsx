import React from "react";
import { LuFolder, LuFolderOpen, LuLink } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useAlterFormLinkedProjects } from "@/features/events/subfeatures/edit/contexts/AlterFormLinkedProjectsContext";
import { useAlterFormLinkedProjectsBehavior } from "@/features/form/hooks/useAlterFormLinkedProjectsBehavior";
import styles from "./AlterFormLinkedProjectsFloatingPanel.module.scss";

// Só ADICIONA vínculos novos — projetos já vinculados (formIds já inclui
// este form) aparecem marcados e travados. Remover 1 vínculo específico é
// feito em ProjectFormsSection (detalhe do projeto), não aqui — ver plano
// da Fase C.
const AlterFormLinkedProjectsFloatingPanel: React.FC = () => {
  const { isOpen, form, close } = useAlterFormLinkedProjects();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  const {
    projects,
    isLoadingProjects,
    alreadyLinkedIds,
    newlySelectedIds,
    toggle,
    hasPublishedSelected,
    submit,
    isSubmitting,
    reset,
  } = useAlterFormLinkedProjectsBehavior({ eventId, form, onDone: close });

  const handleClose = () => {
    reset();
    close();
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={handleClose}
      height="100%"
      size="md"
      overflow="hidden"
    >
      <FloatingPanelHeader
        title="Alterar vinculações"
        icon={LuFolder}
        subtitle={
          form
            ? `Selecione os projetos vinculados a "${form.title}".`
            : undefined
        }
        onClose={handleClose}
      />

      <FloatingPanelContent>
        <CustomWrapper padding="1rem" variant="outlined">
          {isLoadingProjects ? (
            <BaseLoader size={24} color="#999" />
          ) : projects.length === 0 ? (
            <EmptyStateFallback
              title="Nenhum projeto encontrado"
              description="Crie um projeto no evento antes de vincular formulários."
            />
          ) : (
            <div className={styles.projectList}>
              {projects.map((project) => {
                const alreadyLinked = alreadyLinkedIds.has(project.id);
                return (
                  <CheckboxRow
                    key={project.id}
                    id={`alter-form-linked-project-${project.id}`}
                    avatarUrl={project.avatarUrl}
                    label={project.name}
                    hint={alreadyLinked ? "Já vinculado" : undefined}
                    checked={alreadyLinked || newlySelectedIds.has(project.id)}
                    disabled={alreadyLinked}
                    onChange={() => toggle(project.id)}
                    avatarFallbackIcon={LuFolderOpen}
                  />
                );
              })}
            </div>
          )}
        </CustomWrapper>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={handleClose}
        >
          Cancelar
        </Button>
        <span
          title={
            hasPublishedSelected
              ? "Projetos já publicados não podem receber novos formulários — despublique primeiro."
              : undefined
          }
        >
          <Button
            leftIcon={LuLink}
            onClick={submit}
            loading={isSubmitting}
            disabled={newlySelectedIds.size === 0 || hasPublishedSelected}
          >
            Salvar vinculações
          </Button>
        </span>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default AlterFormLinkedProjectsFloatingPanel;
