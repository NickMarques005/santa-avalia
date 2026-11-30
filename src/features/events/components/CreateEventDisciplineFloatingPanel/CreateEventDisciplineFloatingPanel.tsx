import React from "react";
import { LuBookOpen, LuPlus } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import FloatingPanelWrapper from "@/shared/components/overlay/floating-panel/FloatingPanelWrapper";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import TagBatchInput from "@/shared/components/controls/input/TagBatchInput";
import EditDisciplinePanelSidebar from "@/features/disciplines/components/EditDisciplinePanelSidebar";
import ConfigureDisciplinesSection from "@/features/disciplines/components/ConfigureDisciplinesSection";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditEventCreateDiscipline } from "@/features/events/subfeatures/edit/contexts/EditEventCreateDisciplineContext";
import {
  useDisciplineDraftsBehavior,
  type DisciplineDraftsTarget,
} from "@/features/disciplines/hooks/useDisciplineDraftsBehavior";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import styles from "./CreateEventDisciplineFloatingPanel.module.scss";

interface CreateDisciplinesPanelBodyProps {
  eventId: string | null;
  onClose: () => void;
  /** Outro dono (ex.: apresentação) — ver DisciplineDraftsTarget. */
  target?: DisciplineDraftsTarget;
}

// Criação de 1 ou várias disciplinas novas a partir do zero (sem templates —
// isso fica no AddDisciplineTemplatesFloatingPanel). Editar 1 disciplina já
// existente é um painel separado — EditCurrentEventDisciplineSidebarPanel,
// em CurrentEventEditPanelsGroup.
export const CreateDisciplinesPanelBody: React.FC<CreateDisciplinesPanelBodyProps> = ({
  eventId,
  onClose,
  target,
}) => {
  const {
    methods,
    fields,
    stagedNames,
    addStagedName,
    removeStagedName,
    commitStagedNames,
    removeDraft,
    commitDraft,
    invalidIds,
    isSubmitting,
    submitAll,
    selectedId,
    setSelectedId,
    selectedDraft,
  } = useDisciplineDraftsBehavior({ eventId, onDone: onClose, target });

  const hasInvalid = Object.keys(invalidIds).length > 0;

  return (
    <>
      <FloatingPanelHeader
        title="Nova disciplina"
        icon={LuBookOpen}
        subtitle="Adicione uma ou várias disciplinas e configure cada uma como quiser."
        onClose={onClose}
      />

      <BaseForm methods={methods} onSubmit={submitAll} className={styles.form}>
        <FloatingPanelWrapper
          overlay={
            <EditDisciplinePanelSidebar
              open={!!selectedId}
              onClose={() => setSelectedId(null)}
              draft={selectedDraft}
              onCommit={commitDraft}
            />
          }
        >
          <FloatingPanelContent>
            <CustomWrapper fullHeight={false}>
              <ContentSection
                title="Adicionar por nome"
                description="Digite um ou mais nomes e confirme para criar rascunhos em branco."
              >
                <TagBatchInput
                  id="discipline-batch-quick-add"
                  staged={stagedNames}
                  onAddStaged={addStagedName}
                  onRemoveStaged={removeStagedName}
                  onCommit={commitStagedNames}
                  maxTagLength={100}
                  placeholder="Digite o nome da disciplina..."
                  hint="Você pode adicionar várias disciplinas antes de configurar cada uma."
                  dismissibleHint
                />
              </ContentSection>
            </CustomWrapper>

            <CustomWrapper fullHeight={false}>
              <ConfigureDisciplinesSection
                drafts={fields}
                invalidIds={invalidIds}
                onRemove={removeDraft}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </CustomWrapper>
          </FloatingPanelContent>
        </FloatingPanelWrapper>
      </BaseForm>
      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={onClose}
        >
          Cancelar
        </Button>
        <Button
          leftIcon={LuPlus}
          onClick={methods.handleSubmit(submitAll)}
          disabled={fields.length === 0 || hasInvalid}
          loading={isSubmitting}
        >
          Criar {fields.length > 0 ? fields.length : ""} disciplina
          {fields.length === 1 ? "" : "s"}
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

const CreateEventDisciplineFloatingPanel: React.FC = () => {
  const { isOpen, close } = useEditEventCreateDiscipline();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={close}
      height="100%"
      size="md"
      overflow="hidden"
    >
      <CreateDisciplinesPanelBody
        key="create"
        eventId={eventId}
        onClose={close}
      />
    </BaseFloatingPanel>
  );
};

export default CreateEventDisciplineFloatingPanel;
