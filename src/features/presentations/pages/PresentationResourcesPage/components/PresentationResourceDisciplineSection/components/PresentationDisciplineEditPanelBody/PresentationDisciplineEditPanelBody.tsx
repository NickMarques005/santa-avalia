import React from "react";
import { LuBookOpen, LuSave } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseForm from "@/shared/components/form/BaseForm";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import EditDisciplinePanelContent from "@/features/disciplines/components/EditDisciplinePanelContent";
import { useEditEventDisciplineBehavior } from "@/features/disciplines/hooks/useEditEventDisciplineBehavior";
import { usePresentationDiscipline } from "@/features/presentations/services/presentation.api";
import type { PresentationDisciplineEditPanelBodyProps } from "./types";
import styles from "./PresentationDisciplineEditPanelBody.module.scss";

// Mesmo formulário do evento (EditDisciplinePanelContent + useEditEventDisciplineBehavior), salvando na apresentação.
const PresentationDisciplineEditPanelBody: React.FC<PresentationDisciplineEditPanelBodyProps> = ({
  presentationId,
  discipline,
  onClose,
}) => {
  const mutation = usePresentationDiscipline();
  const { methods, submit, isSubmitting } = useEditEventDisciplineBehavior({
    eventId: null,
    discipline,
    onDone: onClose,
    target: {
      update: (disciplineId, payload) => mutation.mutateAsync({ presentationId, disciplineId, action: "update", payload }),
      isSubmitting: mutation.isPending,
    },
  });

  return (
    <>
      <FloatingPanelHeader title="Editar disciplina" subtitle="Atualize os dados dessa disciplina." icon={LuBookOpen} onClose={onClose} />
      <BaseForm methods={methods} onSubmit={submit} className={styles.form}>
        <FloatingPanelContent>
          <EditDisciplinePanelContent discipline={discipline} />
        </FloatingPanelContent>
      </BaseForm>
      <FloatingPanelFooter>
        <Button type="button" scheme="neutral" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button leftIcon={LuSave} onClick={methods.handleSubmit(submit)} loading={isSubmitting}>
          Salvar
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

export default PresentationDisciplineEditPanelBody;
