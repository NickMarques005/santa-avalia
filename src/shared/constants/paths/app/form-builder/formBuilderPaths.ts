import AppPaths, { BASE_APP_PATH } from "../appPaths";

const ROOT = AppPaths.FORM_BUILDER ?? "form-builder";

export const FormBuilderPaths = {
  ROOT,
  BUILD_FORM: "criar",
  FORM_RESULTS: "resultados",
} as const;

type FormBuilderPathKey = keyof typeof FormBuilderPaths;

/**
 * CompleteFormBuilderPaths: caminhos completos (com leading slash)
 * Ex: CompleteFormBuilderPaths.BUILD_FORM -> "/app/form-builder/criar"
 */
export const CompleteFormBuilderPaths: Record<FormBuilderPathKey, string> = Object.fromEntries(
  Object.entries(FormBuilderPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, `${BASE_APP_PATH}/${ROOT}`]; // "/app/form-builder"
    return [key, `${BASE_APP_PATH}/${ROOT}/${value}`];
  })
) as Record<FormBuilderPathKey, string>;

export default {
  FormBuilderPaths,
  CompleteFormBuilderPaths,
};