import React from "react";
import { LuTrash2 } from "react-icons/lu";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useDeletePresentationAction } from "./hooks/useDeletePresentationAction";
import type { PresentationSettingsDeleteSectionProps } from "./types";

// Zona de exclusão: pede o nome da apresentação para confirmar.
const PresentationSettingsDeleteSection: React.FC<PresentationSettingsDeleteSectionProps> = ({ presentation, className }) => {
  const actions = useDeletePresentationAction(presentation);

  return (
    <CustomWrapper fullHeight={false} className={className}>
      <ContentSection title="Excluir apresentação" description="Remove a apresentação da sua lista e da lista dos membros.">
        <div>
          <Button scheme="danger" variant="outline" leftIcon={LuTrash2} onClick={actions.requestDelete}>
            Excluir apresentação
          </Button>
        </div>
      </ContentSection>

      <ConfirmationFloatingPanel
        isOpen={actions.isConfirming}
        onClose={actions.cancelDelete}
        onConfirm={actions.confirmDelete}
        isLoading={actions.isDeleting}
        title="Excluir apresentação?"
        description="Essa ação não pode ser desfeita pela interface."
        confirmText="Excluir"
        danger
        requireValidation
        validationValue={presentation.name}
        validationInputTitle="Digite o nome da apresentação para confirmar"
      />
    </CustomWrapper>
  );
};

export default PresentationSettingsDeleteSection;
