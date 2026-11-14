//form.types.ts
import { CompactCollaborator } from "../../user/types/user.types";
import { FormThemeColor } from "./form-theme.types";
import { FormContent } from "./form-content.types";
import { FormSettings } from "./form-settings.types";
import { FormScoringConfig, SectionWeight } from "./form-scoring.types";
import { ConditionGroup } from "./form-question-config.types";

// Status do formulário
//
// `published` é um gate de propósito, não um estado com significado único:
// - `type:"event"` — libera `assignedEvaluatorIds` a responder e destrava o
//   avanço do evento/apresentação para as próximas etapas.
// - `type:"single"` — NÃO libera acesso de terceiros (isso nunca acontece
//   pra single) e ainda não tem efeito funcional: o único propósito
//   mapeado (habilitar o dono a iniciar preenchimentos avulsos, gerando
//   `EvaluationRecord`s) depende de uma feature ainda não implementada.
//   `published`/`draft`/`archived` já podem ser setados normalmente — só
//   não há regra de negócio ativa reagindo a isso além do lock de estrutura.
// Ver `progress/rdns/RDN - publicacao-formularios.md`.
export type FormStatus = "draft" | "published" | "archived" | "closed";

// Tipo do formulário
export type FormType = "single" | "event";

// Usuário do formulário (alias para melhor semântica)
export type FormUser = CompactCollaborator;

// Header do formulário
export interface FormHeader {
  title: string;
  description?: string;
  bannerUrl?: string;
  // publicId do Cloudinary — necessário pro backend mover de temp/ pra
  // definitivo e limpar a imagem anterior ao substituir/remover.
  bannerImageId?: string | null;
  imageReferenceUrl?: string;
  imageReferenceImageId?: string | null;
}

// Tipo de ação após completar a seção
export type SectionEndAction = "continue" | "submit";

// O que acontece ao terminar a seção. `goto` só aponta para uma seção posterior.
export type SectionAction =
  | { type: "continue" }
  | { type: "goto"; sectionId: string }
  | { type: "submit" };

export interface SectionFlow {
  // Avaliadas em ordem; a primeira cuja condição vale decide.
  rules?: { when: ConditionGroup; then: SectionAction }[];
  default: SectionAction;
}

// Seção do formulário
export interface FormSection {
  id: string;
  title?: string;
  description?: string;

  content: FormContent[];

  order: number;

  // Configuração de peso da seção
  weight?: SectionWeight;

  settings?: {
    shuffleQuestions?: boolean;
    showProgress?: boolean;
  };

  // Define o que acontece após preencher esta seção
  endAction?: SectionEndAction; // Padrão: "continue". Legado: lido como `flow.default` quando não há `flow`
  flow?: SectionFlow;
}

// Estrutura base do formulário (usada para templates e forms)
export interface FormStructure {
  title: string;
  description?: string;
  header?: FormHeader;
  settings?: FormSettings;
  scoring?: FormScoringConfig;
  theme?: {
    color?: FormThemeColor;
  };
  formSnapshotUrl?: string;
  // Fonte gravável do `formSnapshotUrl` (derivado só-leitura pelo backend a
  // partir deste campo, mesmo padrão de `Project.image`/`avatarUrl`). Enviar
  // no PATCH após capturar/subir a imagem — nunca ler `.url` para exibir,
  // usar sempre `formSnapshotUrl`.
  formSnapshot?: { url: string; imageId: string | null; contentHash?: string | null } | null;
  sections: FormSection[];
  collaborators?: FormUser[]; // usuários colaboradores que estão trabalhando (no momento) no formulário
  createdBy?: FormUser;
  updatedBy?: FormUser;
}

// Formulário completo (persisted)
export interface FormRevisionState {
  startedAt: string;
  startedById?: string | null;
  // As avaliações abertas do form foram pausadas (respostas bloqueadas) ao abrir a revisão.
  pauseResponses: boolean;
}

export interface Form extends FormStructure {
  id: string;
  type: FormType;
  eventId?: string;
  // Projetos vinculados via FormAssignment (Form não guarda o vínculo
  // diretamente — 1 form `type:"event"` pode estar em vários projetos).
  // Computado na leitura pelo backend; só populado pra `type:"event"`.
  // `isPublished` alimenta a trava: form ligado a projeto publicado não pode ser
  // excluído/arquivado/despublicado (ver events/helpers/resourceLockReasons.helper.ts).
  projects?: { id: string; name: string; avatarUrl: string | null; isPublished?: boolean }[];
  // Só presente em `type:"single"` — fonte de verdade de dono usada pelo
  // backend (`assertSingleFormOwnership`); `createdBy` é só trilha de
  // auditoria e não é confiável pra gate de propriedade (RDN-3G).
  ownerId?: string | null;
  isPublished: boolean;
  publishedBy?: FormUser;
  createdAt: string;
  updatedAt?: string;
  status: FormStatus;
  // Revisão do form PUBLICADO (edição durante o evento): `revision` sobe a cada revisão publicada (0 = nunca
  // revisado); `revisionState` = há uma revisão aberta (o rascunho em si vem de GET …/revision).
  revision?: number;
  revisionState?: FormRevisionState | null;
  // Link de visualização somente-leitura — só usado quando `type:"single"`.
  // Ver `progress/rdns/RDN - prompt-single-form-view-link.md` e
  // `progress/RDN-3M-form-builder-backend-requests.md` §6.
  viewToken?: string | null;
}

// Obtém todo o conteúdo de uma seção ordenado
export function getSectionContent(section: FormSection): FormContent[] {
  return [...section.content].sort((a, b) => a.order - b.order);
}

// Determina se seção é a última a ser preenchida
export function isFinalSection(section: FormSection): boolean {
  return section.endAction === "submit";
}

// Obtém ação padrão baseada na posição
export function getDefaultEndAction(
  sectionIndex: number,
  totalSections: number
): SectionEndAction {
  return sectionIndex === totalSections - 1 ? "submit" : "continue";
}