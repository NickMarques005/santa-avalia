import { FC } from "react";
import clsx from "clsx";
import BuilderFormTemplateGrid from "./components/BuilderFormTemplateGrid";
import styles from "./BuildFormTemplatesPage.module.scss";
import BuildFormTemplatesHeader from "./components/BuildFormTemplatesHeader";
import { useFormBuilderTheme } from "../../contexts/FormBuilderThemeContext";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useTemplateFormService } from "@/features/templates/hooks/useTemplateFormService";
import { useApplyFormTemplateToForm } from "@/features/form/services/useApplyFormTemplateToForm.api";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { mapFormTemplateToEditFormTemplateItem } from "@/features/templates/helpers/mapFormTemplateToEditFormTemplateItem.helper";
import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

const BuildFormTemplatesPage: FC = () => {
  const { theme } = useFormBuilderTheme();
  // Selectors separados (não um objeto literal) — useSyncExternalStore
  // compara o snapshot por referência; um `=> ({...})` novo a cada chamada
  // nunca é `Object.is`-igual ao anterior, o que reagenda outro render que
  // gera outro objeto novo, em loop infinito ("Maximum update depth
  // exceeded"). Mesmo padrão já usado em useFormBuilderActions/useSection.
  const loadForm = useFormBuilderStore((s) => s.loadForm);
  const formId = useFormBuilderStore((s) => s.formData?.id);
  const formType = useFormBuilderStore((s) => s.formData?.type);
  const formStatus = useFormBuilderStore((s) => s.formData?.status);

  const templatesQuery = useTemplateFormService().useList({ limit: 24, sort: "mostUsed" });
  const templates = templatesQuery.data?.data ?? [];
  const items: EditFormTemplateItem[] = templates.map(mapFormTemplateToEditFormTemplateItem);

  const applyTemplateMutation = useApplyFormTemplateToForm();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const { success, error } = useRequestToast();

  // Aplicar template só sobrescreve `sections` via PATCH REST — forms
  // `event` sincronizam sections via Yjs (não via REST) e forms fora de
  // `draft` podem já ter respostas/avaliadores em andamento (ver
  // FormTemplateService.applyFormTemplateToExistingFormService no backend).
  const canApply = formType === "single" && formStatus === "draft";

  const handleUseTemplate = (item: EditFormTemplateItem) => {
    if (!formId) return;
    if (!canApply) {
      error(
        formType !== "single"
          ? "Aplicar um template só é possível em formulários individuais."
          : "Aplicar um template só é possível em formulários ainda em rascunho.",
      );
      return;
    }
    confirmAndRun(
      async () => {
        try {
          await applyTemplateMutation.mutateAsync({ formId, templateId: item.id });
          await loadForm(formId);
          success(`"${item.title}" foi aplicado a este formulário`, "Template aplicado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível aplicar o template."));
        }
      },
      {
        title: "Usar este template?",
        description: `O conteúdo atual deste formulário será substituído pelo template "${item.title}". Essa ação não pode ser desfeita.`,
        confirmText: "Usar template",
        cancelText: "Cancelar",
        danger: true,
      },
    );
  };

  return (
    <div className={clsx(styles.container, theme.color && `theme-${theme.color}`)}>
      <div className={clsx(styles.contentWrapper, "theme-canvas-bg")}>
        <BuildFormTemplatesHeader />

        <div className={styles.content}>
          <BuilderFormTemplateGrid
            formTemplates={items}
            initialLoading={templatesQuery.isLoading}
            onUseTemplate={handleUseTemplate}
          />
        </div>
      </div>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </div>
  );
};

export default BuildFormTemplatesPage;
