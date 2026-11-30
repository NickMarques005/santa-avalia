import React from "react";
import { LuPlus } from "react-icons/lu";
import { TbCubePlus } from "react-icons/tb";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import FloatingPanelWrapper from "@/shared/components/overlay/floating-panel/FloatingPanelWrapper";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import DisciplineTemplatePicker from "@/features/templates/components/DisciplineTemplatePicker";
import ConfigureDisciplinesSection from "@/features/disciplines/components/ConfigureDisciplinesSection";
import EditDisciplinePanelSidebar from "@/features/disciplines/components/EditDisciplinePanelSidebar";
import {
  useDisciplineDraftsBehavior,
  type DisciplineDraftsTarget,
} from "@/features/disciplines/hooks/useDisciplineDraftsBehavior";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useAddDisciplineTemplates } from "@/features/events/subfeatures/edit/contexts/AddDisciplineTemplatesContext";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import styles from "./AddDisciplineTemplatesFloatingPanel.module.scss";

interface AddDisciplineTemplatesPanelBodyProps {
  eventId: string | null;
  onClose: () => void;
  /** Outro dono (ex.: apresentação) — ver DisciplineDraftsTarget. */
  target?: DisciplineDraftsTarget;
}

// Corpo do painel num componente à parte — precisa ser filho do
// BaseFloatingPanel (não viver no componente de topo, que fica sempre
// montado) pra que useDisciplineDraftsBehavior desmonte/remonte junto com o
// AnimatePresence dele: painel de ação pontual, fechar deve sempre voltar
// zerado da próxima vez (mesmo padrão do CreateEventDisciplineFloatingPanel).
export const AddDisciplineTemplatesPanelBody: React.FC<
  AddDisciplineTemplatesPanelBodyProps
> = ({ eventId, onClose, target }) => {
  const {
    methods,
    fields,
    addTemplates,
    removeDraft,
    commitDraft,
    invalidIds,
    isSubmitting,
    submitAll,
    selectedId,
    setSelectedId,
    selectedDraft,
  } = useDisciplineDraftsBehavior({ eventId, onDone: onClose, target });

  const existingNames = fields.map((f) => f.name);
  const hasInvalid = Object.keys(invalidIds).length > 0;

  return (
    <>
      <FloatingPanelHeader
        title="Adicionar templates de disciplina"
        subtitle="Selecione modelos prontos e configure cada um antes de criar."
        icon={TbCubePlus}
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
            <SectionGrid>
              <CustomWrapper fullHeight={false}>
                <DisciplineTemplatePicker
                  title="Buscar templates"
                  description="Selecione templates prontos como base — dá pra editar tudo depois."
                  existingNames={existingNames}
                  onAddTemplates={addTemplates}
                />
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
            </SectionGrid>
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

const AddDisciplineTemplatesFloatingPanel: React.FC = () => {
  const { isOpen, close } = useAddDisciplineTemplates();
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
      <AddDisciplineTemplatesPanelBody
        key="add-templates"
        eventId={eventId}
        onClose={close}
      />
    </BaseFloatingPanel>
  );
};

export default AddDisciplineTemplatesFloatingPanel;
