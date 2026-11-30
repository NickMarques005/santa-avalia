import React, { useEffect, useState } from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUpdateEventDiscipline } from "@/features/disciplines/services/useUpdateEventDiscipline.api";
import AcademicResponsiblesField from "@/features/disciplines/components/AcademicResponsiblesField";
import { AcademicResponsible } from "@/shared/types/discipline/discipline.types";
import { useResourcesCollaboration } from "@/features/events/subfeatures/edit/contexts/ResourcesCollaborationContext";
import { EditDisciplineResponsiblesFloatingPanelProps } from "./types";
import styles from "./EditDisciplineResponsiblesFloatingPanel.module.scss";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

// Painel leve dedicado só a academicResponsibles — diferente do painel
// completo de edição de disciplina (nome/descrição/avatar), aberto pelo
// botão "Alterar Responsáveis" na página de detalhe.
const EditDisciplineResponsiblesFloatingPanel: React.FC<
  EditDisciplineResponsiblesFloatingPanelProps
> = ({ isOpen, onClose, disciplineId, eventId, initialResponsibles }) => {
  const { success, error } = useRequestToast();
  const updateMutation = useUpdateEventDiscipline();

  const [value, setValue] = useState<AcademicResponsible[]>(initialResponsibles);

  useEffect(() => {
    if (isOpen) setValue(initialResponsibles);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Painel leve dedicado só a academicResponsibles — sinal de colaboração
  // próprio (field "responsibles"), separado do painel principal de edição
  // da disciplina (field "info").
  const { announceStart, announceStop } = useResourcesCollaboration();
  useEffect(() => {
    if (!isOpen) return;
    announceStart("discipline-field", disciplineId, "responsibles");
    return () => announceStop(disciplineId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, disciplineId]);

  const handleSave = async () => {
    if (!eventId) return;
    try {
      await updateMutation.mutateAsync({
        eventId,
        disciplineId,
        payload: { academicResponsibles: value },
      });
      success("As alterações nos responsáveis acadêmicos foram salvas", "Responsáveis atualizados com sucesso");
      onClose();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível atualizar os responsáveis."));
    }
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={updateMutation.isPending ? undefined : onClose}
      size="sm"
      hasOverlay
      overlayDismissible={!updateMutation.isPending}
      contentClassName={styles.panel}
    >
      <div className={styles.container}>
        <FloatingPanelHeader
          title="Alterar responsáveis acadêmicos"
          onClose={onClose}
          actionsDisabled={updateMutation.isPending}
        />

        <FloatingPanelContent>
          <AcademicResponsiblesField value={value} onChange={setValue} />
        </FloatingPanelContent>

        <FloatingPanelFooter>
          <Button
            type="button"
            onClick={onClose}
            disabled={updateMutation.isPending}
            size="md"
            radius="pill"
            scheme="neutral"
            variant="outline"
          >
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            disabled={updateMutation.isPending}
            loading={updateMutation.isPending}
            loadingText="Salvando..."
            size="md"
            radius="pill"
            scheme="primary"
            variant="filled"
          >
            Salvar
          </Button>
        </FloatingPanelFooter>
      </div>
    </BaseFloatingPanel>
  );
};

export default EditDisciplineResponsiblesFloatingPanel;
