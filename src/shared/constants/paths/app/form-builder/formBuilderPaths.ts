import AppPaths, { BASE_APP_PATH } from "../appPaths";

const ROOT = AppPaths.FORM_BUILDER ?? "form-builder";

export const FormBuilderPaths = {
  ROOT,
  BUILD_FORM: "criar",
  FORM_RESULTS: "resultados",
  // Link de visualização somente-leitura de forms `type:"single"` — ver
  // `progress/rdns/RDN - prompt-single-form-view-link.md`. Rota/página
  // ainda não implementada (Fase B em andamento); path reservado aqui pra
  // já ficar correto quando a página for construída.
  VIEW_BY_TOKEN: "ver",
} as const;

type FormBuilderPathKey = keyof typeof FormBuilderPaths;

export const CompleteFormBuilderPaths: Record<FormBuilderPathKey, string> = Object.fromEntries(
  Object.entries(FormBuilderPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, `${BASE_APP_PATH}/${ROOT}`]; // e.g. "/app/form-builder"
    return [key, `${BASE_APP_PATH}/${ROOT}/${value}`]; // e.g. "/app/form-builder/criar"
  })
) as Record<FormBuilderPathKey, string>;

export default {
  FormBuilderPaths,
  CompleteFormBuilderPaths,
};