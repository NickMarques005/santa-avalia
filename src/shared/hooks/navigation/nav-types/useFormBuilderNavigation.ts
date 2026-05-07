import { useNavigationHelper } from "../helper/useNavigationHelper";
import { CompleteFormBuilderPaths } from "@/shared/constants/paths/app/form-builder/formBuilderPaths";
import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import { CompletePreviewFormPaths } from "@/shared/constants/paths/app/form-builder/previewFormSubPaths";

interface NavigateParams {
  replace?: boolean;
  state?: Record<string, unknown>;
}

/** Substitui o token :id em um template path */
function fillFormId(template: string, id: string) {
  const safe = encodeURIComponent(String(id));
  return template.replace(/:id/g, safe);
}

export const useFormBuilderNavigation = () => {
  const { navigateTo, hardNavigateTo, openInNewTab } = useNavigationHelper();

  const navigateToFormBuilderRoot = (params?: NavigateParams) =>
    navigateTo(CompleteFormBuilderPaths.ROOT, params);

  const hardNavigateToFormBuilderRoot = () =>
    hardNavigateTo(CompleteFormBuilderPaths.ROOT);

  // Workspace

  // Navega para o workspace principal (editor)
  const navigateToBuildFormRoot = (formId: string, params?: NavigateParams) => {
    const path = fillFormId(CompleteBuildFormPaths.ROOT, formId);
    return navigateTo(path, params);
  };

  const hardNavigateToBuildFormRoot = (formId: string) => {
    const path = fillFormId(CompleteBuildFormPaths.ROOT, formId);
    return hardNavigateTo(path);
  };

  // Navega para templates do workspace
  const navigateToBuildFormTemplates = (
    formId: string,
    params?: NavigateParams
  ) => {
    const path = fillFormId(CompleteBuildFormPaths.TEMPLATES, formId);
    return navigateTo(path, params);
  };

  const hardNavigateToBuildFormTemplates = (formId: string) => {
    const path = fillFormId(CompleteBuildFormPaths.TEMPLATES, formId);
    return hardNavigateTo(path);
  };

  // Navega para configurações do workspace
  const navigateToBuildFormSettings = (
    formId: string,
    params?: NavigateParams
  ) => {
    const path = fillFormId(CompleteBuildFormPaths.SETTINGS, formId);
    return navigateTo(path, params);
  };

  const hardNavigateToBuildFormSettings = (formId: string) => {
    const path = fillFormId(CompleteBuildFormPaths.SETTINGS, formId);
    return hardNavigateTo(path);
  };

  // Preview

  // Navega para o preview do formulário
  const navigateToFormPreview = (formId: string, params?: NavigateParams) => {
    const path = fillFormId(CompletePreviewFormPaths.ROOT, formId);
    return navigateTo(path, params);
  };

  const hardNavigateToFormPreview = (formId: string) => {
    const path = fillFormId(CompletePreviewFormPaths.ROOT, formId);
    return hardNavigateTo(path);
  };

  // Abre o preview do formulário em nova aba */
  const openFormPreviewInNewTab = (formId: string) => {
    const path = fillFormId(CompletePreviewFormPaths.ROOT, formId);
    return openInNewTab(path);
  };

  /** Navega para visualização de resposta do preview */
  const navigateToFormPreviewResponse = (formId: string, params?: NavigateParams) => {
    const path = fillFormId(CompletePreviewFormPaths.RESPONSE, formId);
    return navigateTo(path, params);
  };

  const hardNavigateToFormPreviewResponse = (formId: string) => {
    const path = fillFormId(CompletePreviewFormPaths.RESPONSE, formId);
    return hardNavigateTo(path);
  };

  /** Abre a resposta do preview em nova aba */
  const openFormPreviewResponseInNewTab = (formId: string) => {
    const path = fillFormId(CompletePreviewFormPaths.RESPONSE, formId);
    return openInNewTab(path);
  };

  // Resultados/Respostas

  const navigateToFormResults = (params?: NavigateParams) =>
    navigateTo(CompleteFormBuilderPaths.FORM_RESULTS, params);

  const hardNavigateToFormResults = () =>
    hardNavigateTo(CompleteFormBuilderPaths.FORM_RESULTS);

  return {
    // Root
    navigateToFormBuilderRoot,
    hardNavigateToFormBuilderRoot,

    // Workspace
    navigateToBuildFormRoot,
    hardNavigateToBuildFormRoot,
    navigateToBuildFormTemplates,
    hardNavigateToBuildFormTemplates,
    navigateToBuildFormSettings,
    hardNavigateToBuildFormSettings,

    // Preview
    navigateToFormPreview,
    hardNavigateToFormPreview,
    navigateToFormPreviewResponse,
    hardNavigateToFormPreviewResponse,
    openFormPreviewInNewTab,
    openFormPreviewResponseInNewTab,

    // Results
    navigateToFormResults,
    hardNavigateToFormResults,
  };
};

export type UseFormBuilderNavigation = ReturnType<
  typeof useFormBuilderNavigation
>;
export default useFormBuilderNavigation;
