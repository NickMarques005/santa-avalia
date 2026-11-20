import { makeRequest } from "@/resources/api/MakeRequest";
import { fetchPagination } from "@/resources/api/FetchPagination";
import {
  MY_FORM_ENDPOINTS,
  FORM_ENDPOINTS,
  EVENT_ENDPOINTS,
  TEMPLATE_FORM_ENDPOINTS,
} from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type {
  Form,
  FormHeader,
  FormSection,
  FormStatus,
} from "@/features/form/types/form.types";
import type { FormSettings } from "@/features/form/types/form-settings.types";
import type { FormScoringConfig } from "@/features/form/types/form-scoring.types";
import type { FormThemeConfig } from "@/features/form/types/form-theme.types";
import type { AcademicEvent } from "@/features/events/types/event.types";
import type {
  FormBuilderVersionEntry,
  FormBuilderVersionDetail,
  FormBuilderVersionSnapshot,
  FormBuilderVersionTrigger,
} from "@/features/form-builder/types/form-builder-version.types";
import type { FormWithSections } from "@/features/form-builder/types/form-builder-import.types";

/**
 * Funções assíncronas simples (não hooks) — consumidas de dentro das
 * actions da store Zustand do Form Builder (`app/stores/form-builder`),
 * onde não é possível usar `useRequestQuery`/`useRequestMutation`. Fora
 * daí, prefira os hooks de `resources/api` normalmente.
 */

export async function fetchFormByIdApi(formId: string): Promise<Form> {
  const res = await makeRequest<Response<Form>>({
    endpoint: MY_FORM_ENDPOINTS.GET_BY_ID(formId),
    method: "GET",
  });
  if (!res.data) {
    throw new Error(res.error || res.message || "Formulário não encontrado");
  }
  return res.data;
}

// Busca só os itens (seções/conteúdo) dos forms "própios" (recentes/eventos)
// selecionados no painel de importação — nunca o form completo. Autorização
// (dono OU membro do evento do form) é enforced no backend, na própria
// query — este endpoint nunca devolve um form que o usuário não pode ver.
export async function fetchFormItemsForImportApi(
  ids: string[],
): Promise<FormWithSections[]> {
  if (ids.length === 0) return [];
  const res = await makeRequest<Response<FormWithSections[]>>({
    endpoint: MY_FORM_ENDPOINTS.IMPORT_ITEMS,
    method: "GET",
    // comma-joined, mesma convenção de `ids` já usada em
    // useListEventForms.api.ts / FORM_ENDPOINTS.LIST — o backend faz
    // parseIdsFilter esperando string separada por vírgula, não array repetido.
    queryParams: { ids: ids.join(",") },
  });
  return res.data ?? [];
}

// Mesmo contrato do de cima, para templates (aba Templates do Importar Questões).
export async function fetchTemplateItemsForImportApi(ids: string[]): Promise<FormWithSections[]> {
  if (ids.length === 0) return [];
  const res = await makeRequest<Response<FormWithSections[]>>({
    endpoint: TEMPLATE_FORM_ENDPOINTS.IMPORT_ITEMS,
    method: "GET",
    queryParams: { ids: ids.join(",") },
  });
  return res.data ?? [];
}

// Payload parcial — cobre metadados (título/descrição/header/status) e os
// campos fora do Y.Doc (settings/scoring/theme), decisão fechada em
// `progress/rdns/RDN - Form Builder Completo.md` §4/§7: todos autosalvam
// via este mesmo PATCH REST, independente do tipo do form.
export interface PatchFormPayload {
  title?: string;
  description?: string;
  header?: Partial<FormHeader>;
  status?: FormStatus;
  settings?: FormSettings;
  scoring?: FormScoringConfig;
  theme?: FormThemeConfig;
  // Só enviado pra forms `type:"single"` — em `type:"event"` a estrutura
  // sincroniza via Y.Doc, não por este PATCH (RDN Completo §4/§7).
  sections?: FormSection[];
  // Fonte gravável de `formSnapshotUrl` — backend deriva a URL de leitura a
  // partir deste campo (mesmo padrão de `Project.image`/`avatarUrl`).
  formSnapshot?: { url: string; imageId: string | null; contentHash?: string | null; sourceHash?: string | null } | null;
}

export async function patchFormApi(
  formId: string,
  payload: PatchFormPayload,
): Promise<Form> {
  const res = await makeRequest<Response<Form>>({
    endpoint: MY_FORM_ENDPOINTS.UPDATE(formId),
    method: "PATCH",
    data: payload,
  });
  if (!res.data) {
    throw new Error(res.error || res.message || "Falha ao salvar formulário");
  }
  return res.data;
}

const VERSIONS_PAGE_LIMIT = 20;

// Histórico de versões restauráveis. Ver
// `src/features/form-builder/types/form-builder-version.types.ts`.
//
// `eventId` presente só pra forms `type:"event"` — nesse caso a chamada vai
// pra rota aninhada em `/events/:eventId/forms/:id/versions`
// (`requireEventPermission` no backend), em vez da rota genérica
// `/forms/:id/versions` (só ownership de `single`). Sem isso, checkpoints de
// forms de evento passariam por `assertSingleFormOwnership`, que não faz
// nenhuma checagem de permissão pra `type !== "single"`.
export function fetchFormVersionsPage(
  formId: string,
  page: number,
  eventId?: string | null,
): Promise<PaginatedResult<FormBuilderVersionEntry>> {
  return fetchPagination<FormBuilderVersionEntry>({
    endpoint: eventId
      ? FORM_ENDPOINTS.LIST_VERSIONS(eventId, formId)
      : MY_FORM_ENDPOINTS.LIST_VERSIONS(formId),
    query: { page, limit: VERSIONS_PAGE_LIMIT },
  });
}

/**
 * `item` pode vir `null` quando o backend decide não criar (throttle de 2h,
 * versionamento automático desligado nas Configurações Globais, etc.) e
 * ainda não existia nenhuma versão anterior pra reaproveitar — não é uma
 * falha, então checa `res.success` (não `res.data`) pra decidir se lança.
 */
export async function createFormVersionApi(
  formId: string,
  snapshot: FormBuilderVersionSnapshot,
  trigger: FormBuilderVersionTrigger,
  eventId?: string | null,
): Promise<{ item: FormBuilderVersionEntry | null; created: boolean }> {
  const res = await makeRequest<Response<{ item: FormBuilderVersionEntry | null; created: boolean }>>({
    endpoint: eventId
      ? FORM_ENDPOINTS.CREATE_VERSION(eventId, formId)
      : MY_FORM_ENDPOINTS.CREATE_VERSION(formId),
    method: "POST",
    data: { ...snapshot, trigger },
  });
  if (!res.success || !res.data) {
    throw new Error(res.error || res.message || "Falha ao salvar versão");
  }
  return res.data;
}

export async function fetchFormVersionApi(
  formId: string,
  versionId: string,
  eventId?: string | null,
): Promise<FormBuilderVersionDetail> {
  const res = await makeRequest<Response<FormBuilderVersionDetail>>({
    endpoint: eventId
      ? FORM_ENDPOINTS.GET_VERSION(eventId, formId, versionId)
      : MY_FORM_ENDPOINTS.GET_VERSION(formId, versionId),
    method: "GET",
  });
  if (!res.data) {
    throw new Error(res.error || res.message || "Versão não encontrada");
  }
  return res.data;
}

// Restaurar server-side só existe pra `type:"single"` — `type:"event"`
// restaura client-orchestrated via Yjs (ver `versioning.actions.ts`), não
// tem endpoint próprio.
export async function restoreFormVersionApi(
  formId: string,
  versionId: string,
): Promise<Form> {
  const res = await makeRequest<Response<Form>>({
    endpoint: MY_FORM_ENDPOINTS.RESTORE_VERSION(formId, versionId),
    method: "POST",
  });
  if (!res.data) {
    throw new Error(res.error || res.message || "Falha ao restaurar versão");
  }
  return res.data;
}

// Exclui uma versão do histórico — backend decrementa os assets
// referenciados (AssetService) antes de apagar o documento, então imagens
// exclusivas dessa versão só saem do Cloudinary depois da janela de graça
// do job de GC, não na hora.
export async function deleteFormVersionApi(
  formId: string,
  versionId: string,
  eventId?: string | null,
): Promise<void> {
  await makeRequest<Response<null>>({
    endpoint: eventId
      ? FORM_ENDPOINTS.DELETE_VERSION(eventId, formId, versionId)
      : MY_FORM_ENDPOINTS.DELETE_VERSION(formId, versionId),
    method: "DELETE",
  });
}

// "Limpar histórico" — apaga todas as versões do form, sem reter nenhuma
// (decisão confirmada com o usuário).
export async function clearFormVersionsApi(
  formId: string,
  eventId?: string | null,
): Promise<void> {
  await makeRequest<Response<null>>({
    endpoint: eventId
      ? FORM_ENDPOINTS.CLEAR_VERSIONS(eventId, formId)
      : MY_FORM_ENDPOINTS.CLEAR_VERSIONS(formId),
    method: "DELETE",
  });
}

export async function fetchRelatedEventApi(
  eventId: string,
): Promise<AcademicEvent> {
  const res = await makeRequest<Response<AcademicEvent>>({
    endpoint: EVENT_ENDPOINTS.GET_EVENT_BY_ID(eventId),
    method: "GET",
  });
  if (!res.data) {
    throw new Error(res.error || res.message || "Evento não encontrado");
  }
  return res.data;
}
