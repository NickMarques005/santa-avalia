import React from "react";
import { useFormBuilderTheme } from "@/features/form-builder/contexts/FormBuilderThemeContext";
import { useSubmitConfirmation } from "@/app/contexts/local/response-form/SubmitConfirmationContext";
import { useResponseFormCleaning } from "@/app/contexts/local/response-form/ResponseFormCleaningContext";
import { useSubmitWithScoring } from "@/app/contexts/local/response-form/SubmitWithScoringContext";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import JustificationFloatingPanel from "./panels/JustificationFloatingPanel";
import { FinalGradeField } from "@/features/evaluations/components/_shared/FinalGradeField";
import { GeneralCommentField } from "@/features/evaluations/components/_shared/GeneralCommentField";
import { GrSend } from "react-icons/gr";
import { LuTrash2 } from "react-icons/lu";

const PreviewPanelsGroup: React.FC = () => {
  const { theme } = useFormBuilderTheme();
  // Modal de confirmação de submit
  const submitConfirmation = useSubmitConfirmation();
  // Limpeza do formulário
  const formClear = useResponseFormCleaning();

  // Context de submit com scoring
  const {
    isSubmitting,
    requiresJustification,
    justificationScore,
    checkScoring,
    submitWithoutJustification,
    submitWithJustification,
    cancelSubmitJustification,
    gradeMode,
    validateManualFinalGrade,
  } = useSubmitWithScoring();

  // Handler do modal de confirmação — mesma ordem da avaliação real: nota final primeiro, depois a média.
  const handleConfirmSubmit = async () => {
    // Nota manual inválida/vazia mantém o painel aberto com o erro no campo.
    if (!validateManualFinalGrade()) return;
    submitConfirmation.closeConfirmation();

    // ETAPA 1: Verifica se precisa justificativa (SEM loading)
    const needsJustification = await checkScoring();

    // ETAPA 2: Se NÃO precisa justificativa, submete direto
    if (!needsJustification) {
      await submitWithoutJustification();
    }
    // Se precisa justificativa, o modal será aberto automaticamente
    // pelo estado requiresJustification
  };

  // Handler de cancelamento da justificativa
  const handleCancelJustification = () => {
    cancelSubmitJustification();
  };
  return (
    <>
      {/* Modal de confirmação de submit */}
      <ConfirmationFloatingPanel
        isOpen={submitConfirmation.isModalOpen}
        onClose={submitConfirmation.closeConfirmation}
        onConfirm={handleConfirmSubmit}
        isLoading={false} // Nunca mostra loading aqui
        title="Enviar formulário (Preview)"
        description="Este é apenas um teste do preview. O formulário não será realmente enviado."
        confirmText="Simular Envio"
        cancelText="Cancelar"
        icon={GrSend}
      >
        {gradeMode === "manual" && <FinalGradeField />}
        <GeneralCommentField />
      </ConfirmationFloatingPanel>

      {/* Modal de justificativa */}
      <JustificationFloatingPanel
        isOpen={requiresJustification}
        onClose={handleCancelJustification}
        onSubmit={submitWithJustification}
        isLoading={isSubmitting}
        scoreResult={justificationScore}
        themeColor={theme?.color}
      />

      {/* Modal de limpeza de respostas */}
      <ConfirmationFloatingPanel
        isOpen={formClear.isConfirmationOpen}
        onClose={formClear.closeConfirmation}
        onConfirm={formClear.handleClearAllWithConfirmation}
        isLoading={formClear.isClearing}
        title="Limpar formulário?"
        description="Todas as respostas serão removidas. Não será possível desfazer esta ação."
        confirmText="Limpar"
        cancelText="Cancelar"
        icon={LuTrash2}
        danger={true}
      />
    </>
  );
};

export default PreviewPanelsGroup;
