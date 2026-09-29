import React from "react";
import { LuFilePlus2, LuLayoutTemplate } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useDuplicateFormIntoMine } from "@/features/form/services/useDuplicateFormIntoMine.api";
import { useCreateTemplateFromForm } from "@/features/form/services/useCreateTemplateFromForm.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useFormViewShare } from "@/features/form/hooks/useFormViewShare";
import { viewFormActionDropdownOptions } from "@/features/form-builder/constants/formBuilderActionDropdown.options";
import { FormBuilderActionType } from "@/features/form-builder/types/form-builder-actions.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

interface FormViewerActionsDropdownProps {
  formId: string;
  formTitle?: string;
}

const FormViewerActionsDropdown: React.FC<FormViewerActionsDropdownProps> = ({
  formId,
  formTitle,
}) => {
  const { success, error } = useRequestToast();
  const duplicateMutation = useDuplicateFormIntoMine();
  const templateMutation = useCreateTemplateFromForm();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const { shareFormView } = useFormViewShare();

  const handleShare = () => {
    shareFormView({ url: window.location.href, title: formTitle });
  };

  const handleCreateFormFromIt = () => {
    confirmAndRun(
      async () => {
        try {
          await duplicateMutation.mutateAsync({ formId });
          success(`${formTitle} foi adicionado à sua biblioteca`, "Formulário criado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível criar o formulário a partir dele."));
        }
      },
      {
        title: "Criar formulário a partir dele?",
        description: "Cria uma cópia independente deste formulário na sua biblioteca — o formulário original não é alterado.",
        confirmText: "Criar formulário",
        cancelText: "Cancelar",
        danger: false,
        icon: LuFilePlus2,
        keepOpenWhileRunning: true,
      },
    );
  };

  const handleCreateTemplateFromIt = () => {
    confirmAndRun(
      async () => {
        try {
          await templateMutation.mutateAsync({ formId });
          success(`O template foi criado a partir de ${formTitle}`, "Template criado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível criar o template a partir dele."));
        }
      },
      {
        title: "Criar template a partir dele?",
        description: "Cria um template a partir deste formulário na sua biblioteca de templates.",
        confirmText: "Criar template",
        cancelText: "Cancelar",
        danger: false,
        icon: LuLayoutTemplate,
        keepOpenWhileRunning: true,
      },
    );
  };

  const handleActionSelect = (action: FormBuilderActionType) => {
    switch (action) {
      case "share":
        handleShare();
        break;
      case "duplicate-form":
        handleCreateFormFromIt();
        break;
      case "create-template":
        handleCreateTemplateFromIt();
        break;
      // "create-from-it" só abre o submenu, não é uma ação selecionável
    }
  };

  return (
    <>
      <ActionDropdown
        actions={viewFormActionDropdownOptions}
        onSelect={handleActionSelect}
        iconSize={20}
        ariaLabel="Ações"
        showChevron={false}
        buttonVariant="ghost"
        buttonScheme="neutral"
        disabled={duplicateMutation.isPending || templateMutation.isPending}
      />
      <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default FormViewerActionsDropdown;
