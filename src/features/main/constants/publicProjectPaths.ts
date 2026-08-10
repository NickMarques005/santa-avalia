import { buildSlug } from "@/shared/utils/string/slugHandler";

const ROOT = "projetos";

export const PublicProjectPaths = {
  ROOT,
  ALL: "todos",
  VIEW: ":id/:slug",
} as const;

type PublicProjectPathsKey = keyof typeof PublicProjectPaths;

export const CompletePublicProjectPaths: Record<PublicProjectPathsKey, string> =
  Object.fromEntries(
    Object.entries(PublicProjectPaths).map(([key, value]) => {
      if (key === "ROOT") return [key, `/${ROOT}`];
      return [key, `/${ROOT}/${value}`];
    })
  ) as Record<PublicProjectPathsKey, string>;

export const allProjectsPath = () => CompletePublicProjectPaths.ALL;

/**
 * URL para o detalhe de um projeto.
 * O ID garante o lookup, o slug é decorativo para SEO e legibilidade.
 *
 * @example
 * projectViewPath("Sistema de IA", "5253255a")
 * → "/projetos/5253255a/sistema-de-ia"
 */
export const projectViewPath = (name: string, id: string) =>
  `/${ROOT}/${id}/${buildSlug(name)}`;

export default {
  PublicProjectPaths,
  CompletePublicProjectPaths,
  allProjectsPath,
  projectViewPath,
};