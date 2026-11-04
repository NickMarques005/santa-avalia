const ROOT = "projetos";

export const PublicProjectPaths = {
  ROOT,
  ALL: "todos",
  /** O `slug` do servidor (`{nome}-{hash8}`) é a identidade pública do projeto. */
  VIEW: ":slug",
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

/** "Todos os projetos" filtrado por uma disciplina (`?discipline=<id>`). */
export const allProjectsByDisciplinePath = (disciplineId: string) =>
  `${CompletePublicProjectPaths.ALL}?discipline=${disciplineId}`;

/**
 * URL para o detalhe de um projeto, pelo slug do servidor.
 *
 * @example
 * projectViewPath("sistema-de-ia-5253255a")
 * → "/projetos/sistema-de-ia-5253255a"
 */
export const projectViewPath = (slug: string) => `/${ROOT}/${slug}`;

export default {
  PublicProjectPaths,
  CompletePublicProjectPaths,
  allProjectsPath,
  projectViewPath,
};