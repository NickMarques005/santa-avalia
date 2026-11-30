import { IconType } from "react-icons";
import {
  LuFilePen,
  LuGlobe,
  LuArchive,
  LuFlag,
  LuFolderOpen,
  LuGitBranch,
} from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import { FormOverviewItem, MyFormScope } from "@/shared/types/form/form.item.types";
import { ResourceBadgeVariant } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { FormStatus } from "../../../shared/types/form/form.types";

// Abas da Biblioteca de formulários — cada uma é uma rota/coleção própria (não um filtro), como em Templates:
// público (publicados com visibilidade pública, de qualquer dono — nunca rascunho), meus (formulários avulsos que sou dono)
// e projetos (formulários dos eventos de que participo).
export type FormsTabType = "public" | "mine" | "project";

export const FORMS_TAB_TYPES: FormsTabType[] = ["public", "mine", "project"];

export const FORMS_TAB_LABEL: Record<FormsTabType, string> = {
  public: "Público",
  mine: "Meus",
  project: "Projetos",
};

// Rota da lixeira da biblioteca (irmã das abas, mesmo nível de `:tab`)
export const FORMS_BIN_SLUG = "lixeira";

// Segmento da URL (biblioteca/formularios/:tab)
export const FORMS_TAB_SLUG: Record<FormsTabType, string> = {
  public: "publicos",
  mine: "meus",
  project: "projetos",
};

// Texto do estado vazio (sem busca ativa) de cada aba.
export const FORMS_TAB_EMPTY_DESCRIPTION: Record<FormsTabType, string> = {
  public: "Ainda não há formulários públicos publicados.",
  mine: "Você ainda não criou nenhum formulário.",
  project: "Nenhum formulário dos seus projetos por enquanto.",
};

export const FORMS_DEFAULT_TAB: FormsTabType = "mine";

/** Query param do filtro "Sendo editados agora" em Meus Formulários (link "Ver" do toast). */
export const FORMS_EDITING_NOW_PARAM = "editandoAgora";

// `scope` de GET forms/me que cada aba consome ("mine" do back inclui os de evento; aqui "meus" são só os avulsos).
export const FORMS_TAB_SCOPE: Record<FormsTabType, MyFormScope> = {
  public: "public",
  mine: "individual",
  project: "project",
};

// Filtro de status dentro de cada aba (chips abaixo dos cards). "all" = sem filtro.
export type FormStatusFilterValue = "all" | FormStatus;

export const FORM_STATUS_FILTER_VALUES: FormStatusFilterValue[] = ["all", "published", "draft", "archived", "closed"];

export const FORM_STATUS_FILTER_LABEL: Record<FormStatusFilterValue, string> = {
  all: "Todos",
  published: "Publicados",
  draft: "Rascunhos",
  archived: "Arquivados",
  closed: "Encerrados",
};

// Ordenação da listagem
export type FormOverviewSortValue =
  | "recent"
  | "oldest"
  | "most_responses"
  | "alphabetical";

export interface FormOverviewSortOption {
  value: FormOverviewSortValue;
  label: string;
}

export const formOverviewSorterOptions: FormOverviewSortOption[] = [
  { value: "recent", label: "Mais recentes" },
  { value: "oldest", label: "Mais antigos" },
  { value: "most_responses", label: "Mais respostas" },
  { value: "alphabetical", label: "Ordem alfabética" },
];

export const FORM_SORT_VALUES: FormOverviewSortValue[] = [
  "recent",
  "oldest",
  "most_responses",
  "alphabetical",
];

// Comparadores puros — usados pelo useOverviewFormControls, testáveis isolados
export const FORM_SORT_COMPARATORS: Record<
  FormOverviewSortValue,
  (a: FormOverviewItem, b: FormOverviewItem) => number
> = {
  recent: (a, b) =>
    new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  oldest: (a, b) =>
    new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime(),
  most_responses: (a, b) => (b.responsesCount ?? 0) - (a.responsesCount ?? 0),
  alphabetical: (a, b) => a.title.localeCompare(b.title, "pt-BR"),
};

// Status label/variant — reaproveitado pelo card e pelos badges
export const FORM_STATUS_LABEL: Record<FormStatus, string> = {
  draft: "Rascunho",
  published: "Publicado",
  archived: "Arquivado",
  closed: "Encerrado",
};

export const FORM_STATUS_VARIANT: Record<FormStatus, ResourceBadgeVariant> = {
  draft: "neutral",
  published: "success",
  archived: "archived",
  closed: "purple",
};

// Publicado com revisão aberta (`revisionState`): badge extra ao lado do status — o form continua publicado.
export const FORM_REVISION_BADGE = { label: "Em revisão", variant: "warning", icon: LuGitBranch } as const;

export const FORM_STATUS_ICON: Record<FormStatus, IconType> = {
  draft: LuFilePen,
  published: LuGlobe,
  archived: LuArchive,
  // Mesmo ícone do evento encerrado (eventStatusDisplay).
  closed: LuFlag,
};

// Tag de tipo (De Projeto / Individual) — reaproveitada pelo card e pela
// coluna de tipo da tabela, mesmo esquema de lookup dos badges de status.
export const FORM_TYPE_TAG_LABEL: Record<"event" | "single", string> = {
  event: "De Projeto",
  single: "Individual",
};

export const FORM_TYPE_TAG_ICON: Record<"event" | "single", IconType> = {
  event: LuFolderOpen,
  single: FaRegUser,
};

export const FORM_TYPE_TAG_COLOR: Record<"event" | "single", string> = {
  event: "#2563eb",
  single: "#f23131",
};
