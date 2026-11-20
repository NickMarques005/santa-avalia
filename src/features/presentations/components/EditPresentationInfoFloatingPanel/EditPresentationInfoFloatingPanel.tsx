import React, { useState } from "react";
import { LuPencil, LuSave } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUpdatePresentation } from "@/features/presentations/services/presentation.api";
import PresentationInfoFields from "@/features/presentations/components/PresentationInfoFields/PresentationInfoFields";
import {
  toPresentationInfoPayload,
  toPresentationInfoValues,
  validatePresentationInfo,
} from "@/features/presentations/helpers/presentationInfo";
import type { Presentation } from "@/features/presentations/types/presentation.types";

interface EditPresentationInfoFloatingPanelProps {
  presentation: Presentation;
  isOpen: boolean;
  onClose: () => void;
}

interface BodyProps {
  presentation: Presentation;
  onClose: () => void;
}

// Corpo como filho do BaseFloatingPanel: remonta a cada abertura, então o formulário sempre começa do que está salvo.
const EditPresentationInfoBody: React.FC<BodyProps> = ({ presentation, onClose }) => {
  const saved = toPresentationInfoValues(presentation);
  const [values, setValues] = useState(saved);
  const updateMutation = useUpdatePresentation();
  const { success, error } = useRequestToast();
  const changed = JSON.stringify(values) !== JSON.stringify(saved);

  const submit = async () => {
    const invalid = validatePresentationInfo(values);
    if (invalid) return error(invalid);
    try {
      await updateMutation.mutateAsync({ presentationId: presentation.id, payload: toPresentationInfoPayload(values) });
      success("As informações foram salvas.", "Apresentação atualizada");
      onClose();
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : "Não foi possível salvar.");
    }
  };

  return (
    <>
      <FloatingPanelHeader
        title="Editar apresentação"
        icon={LuPencil}
        subtitle="Avatar, nome, descrição e data prevista."
        onClose={onClose}
      />
      <FloatingPanelContent>
        <PresentationInfoFields
          values={values}
          onChange={setValues}
          warnPastDate={presentation.status === "draft"}
        />
      </FloatingPanelContent>
      <FloatingPanelFooter>
        <Button type="button" scheme="neutral" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button leftIcon={LuSave} disabled={!changed} onClick={submit} loading={updateMutation.isPending}>
          Salvar alterações
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

const EditPresentationInfoFloatingPanel: React.FC<EditPresentationInfoFloatingPanelProps> = ({
  presentation,
  isOpen,
  onClose,
}) => (
  <BaseFloatingPanel isOpen={isOpen} onClose={onClose} size="md">
    <EditPresentationInfoBody presentation={presentation} onClose={onClose} />
  </BaseFloatingPanel>
);

export default EditPresentationInfoFloatingPanel;
