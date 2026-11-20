import AppPaths from "../appPaths";
import { FormBuilderPaths } from "./formBuilderPaths";

const BUILD_ROUTE = FormBuilderPaths.BUILD_FORM; // "criar"
const SLUG_BUILD_ROOT = `${BUILD_ROUTE}/:id`; // "criar/:id"

export const BuildFormSubPaths = {
  FORM: "", // Root do workspace
  TEMPLATES: "templates",
  RECENT: "recentes",
  SETTINGS: "configuracoes",
} as const;

export const BuildFormPaths = {
  BUILD_ROUTE,
  ROOT: SLUG_BUILD_ROOT,
  ...BuildFormSubPaths,
} as const;

type Key = keyof typeof BuildFormPaths;

const BASE = `${AppPaths.ROOT}/${FormBuilderPaths.ROOT}/${SLUG_BUILD_ROOT}`;
const BASE_WITH_SLASH = `/${BASE}`; // "/app/form-builder/criar/:id"

export const CompleteBuildFormPaths: Record<Key, string> = Object.fromEntries(
  Object.entries(BuildFormPaths).map(([k, v]) => {
    if (k === "ROOT") {
      return [k, BASE_WITH_SLASH];
    }
    const suffix = v === "" ? "" : `/${v}`;
    return [k, `${BASE_WITH_SLASH}${suffix}`];
  })
) as Record<Key, string>;

export default {
  BuildFormSubPaths,
  BuildFormPaths,
  CompleteBuildFormPaths,
};