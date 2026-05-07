import AppPaths from "../appPaths";
import { FormBuilderPaths } from "./formBuilderPaths";

const BUILD_ROUTE = FormBuilderPaths.BUILD_FORM; // "criar"
const SLUG_BUILD_ROOT = `${BUILD_ROUTE}/:id`; // "criar/:id"
const PREVIEW_ROOT = "preview"; // "preview"

export const PreviewFormSubPaths = {
  PREVIEW: "", // Root do preview
  RESPONSE: "resposta", // Visualização de resposta
} as const;

export const PreviewFormPaths = {
  ROOT: PREVIEW_ROOT,
  ...PreviewFormSubPaths,
} as const;

type PreviewKey = keyof typeof PreviewFormPaths;

const BASE = `${AppPaths.ROOT}/${FormBuilderPaths.ROOT}/${SLUG_BUILD_ROOT}/${PREVIEW_ROOT}`;
const BASE_WITH_SLASH = `/${BASE}`; // "/app/form-builder/criar/:id/preview"

export const CompletePreviewFormPaths: Record<PreviewKey, string> = Object.fromEntries(
  Object.entries(PreviewFormPaths).map(([k, v]) => {
    if (k === "ROOT") {
      return [k, BASE_WITH_SLASH];
    }
    const suffix = v === "" ? "" : `/${v}`;
    return [k, `${BASE_WITH_SLASH}${suffix}`];
  })
) as Record<PreviewKey, string>;

export default {
  PreviewFormSubPaths,
  PreviewFormPaths,
  CompletePreviewFormPaths,
};