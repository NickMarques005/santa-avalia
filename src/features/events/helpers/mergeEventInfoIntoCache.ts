import type { AcademicEvent } from "@/features/events/types/event.types";
import type { UpdateEventInfoPayload } from "@/features/events/types/event.update.types";
import type { Response } from "@/shared/types/api/response.types";

// Campos que o PATCH /events/:id/info (e o socket kind:"info") realmente devolvem —
// nunca inclui members/organizers/memberIds/organizerIds (só a resposta do GET
// enriquece esses campos). Usado tanto pela mutation quanto pelo EditEventSocketProvider
// para não duplicar essa lista em dois lugares.
const SAFE_INFO_FIELDS = [
  "name",
  "shortDescription",
  "description",
  "period",
  "location",
  "image",
  "slug",
  "effectiveStartAt",
  "effectiveEndAt",
  "updatedAt",
] as const satisfies readonly (keyof AcademicEvent)[];

// Subconjunto de SAFE_INFO_FIELDS com o mesmo shape em UpdateEventInfoPayload
// e AcademicEvent — copiados direto. "location" fica fora daqui porque é um
// merge parcial (name/address/latitude/longitude podem vir só alguns de cada
// vez) em vez de substituição direta; tem tratamento próprio abaixo.
const PAYLOAD_FALLBACK_FIELDS = [
  "name",
  "shortDescription",
  "description",
  "period",
  "image",
] as const satisfies readonly (keyof UpdateEventInfoPayload & keyof AcademicEvent)[];

export function mergeEventInfoIntoCache<T extends AcademicEvent | null | undefined>(
  old: T,
  patch: Partial<AcademicEvent>,
  // payload = o que o client mandou nesse PATCH (só presente na mutation do
  // próprio autor da edição, não no evento vindo do socket). O backend omite
  // campos vazios/limpos na resposta em vez de mandar null — sem isso, "não
  // veio no patch" e "foi limpo" ficam indistinguíveis, e um campo que o
  // usuário esvaziou (ex: removeu a imagem) parece nunca ter mudado.
  payload?: UpdateEventInfoPayload,
): T {
  if (!old) return old;

  const safePatch: Partial<AcademicEvent> = {};
  for (const key of SAFE_INFO_FIELDS) {
    if (key in patch) {
      (safePatch as Record<string, unknown>)[key] = patch[key];
    }
  }

  if (payload) {
    for (const key of PAYLOAD_FALLBACK_FIELDS) {
      if (!(key in patch) && key in payload) {
        (safePatch as Record<string, unknown>)[key] = payload[key];
      }
    }

    if (!("location" in patch) && payload.location) {
      safePatch.location = { ...old.location, ...payload.location };
    }
  }

  return { ...old, ...safePatch };
}

// Shape real guardada em ["current-my-event", ...] no React Query: o envelope
// cru que useRequestQuery armazena (Response<AcademicEvent | null> — o mesmo
// JSON que o backend devolve). `select` em useGetEventBySlug desembrulha isso
// pra AcademicEvent só na LEITURA (o valor retornado pelo hook) — nunca
// reescreve o cache. setQueryData/getQueryData sempre operam nesse nível
// (envelope), não no AcademicEvent direto: escrever/ler AcademicEvent aqui
// por engano faz um merge sem nenhum efeito visível (a UI continua lendo o
// `.data` antigo) — foi exatamente esse bug (cache só atualizava no refresh).
export type EventDetailQueryData = Response<AcademicEvent | null>;

/** Mesma lógica de mergeEventInfoIntoCache, mas operando no envelope do cache. */
export function mergeEventInfoEnvelope<T extends EventDetailQueryData | null | undefined>(
  old: T,
  patch: Partial<AcademicEvent>,
  payload?: UpdateEventInfoPayload,
): T {
  if (!old) return old;
  return { ...old, data: mergeEventInfoIntoCache(old.data ?? null, patch, payload) };
}

// Campos que a resposta de archive/unarchive/publish/unpublish (e o socket
// kind:"lifecycle") realmente devolvem — mesmo raciocínio de SAFE_INFO_FIELDS:
// restringe o merge só ao que essa operação de fato muda, pra não sobrescrever
// members/organizers computados com uma resposta que pode não os enriquecer.
// `isPublished`/`publishedAt`/`status` mudam em publish/unpublish e nas
// transições do agendador (upcoming → in_progress → completed).
const LIFECYCLE_FIELDS = [
  "isPublished",
  "publishedAt",
  "status",
  "isArchived",
  "archivedAt",
  "archivedBy",
  "archiveReason",
  // Fase 2: prorrogação, horários reais e estado operacional mudam nas transições do agendador/manuais.
  "extendedEndAt",
  "actualStartAt",
  "actualEndAt",
  "lifecycle",
  "updatedAt",
] as const satisfies readonly (keyof AcademicEvent)[];

export function mergeEventLifecycleIntoCache<T extends AcademicEvent | null | undefined>(
  old: T,
  patch: Partial<AcademicEvent>,
): T {
  if (!old) return old;

  const safePatch: Partial<AcademicEvent> = {};
  for (const key of LIFECYCLE_FIELDS) {
    if (key in patch) {
      (safePatch as Record<string, unknown>)[key] = patch[key];
    }
  }

  return { ...old, ...safePatch };
}

/** Mesma lógica de mergeEventLifecycleIntoCache, mas operando no envelope do cache. */
export function mergeEventLifecycleEnvelope<T extends EventDetailQueryData | null | undefined>(
  old: T,
  patch: Partial<AcademicEvent>,
): T {
  if (!old) return old;
  return { ...old, data: mergeEventLifecycleIntoCache(old.data ?? null, patch) };
}

// PATCH /events/:id/settings (e o socket kind:"settings") devolvem o evento com
// o campo settings JÁ deep-merged pelo backend — diferente de info/lifecycle,
// não precisa de uma allowlist de campos: "settings" e "updatedAt" substituem
// o que já está no cache por inteiro, sem risco de perder outros campos do
// evento (name, members, etc. não fazem parte dessa resposta).
const SETTINGS_FIELDS = ["settings", "updatedAt"] as const satisfies readonly (keyof AcademicEvent)[];

export function mergeEventSettingsIntoCache<T extends AcademicEvent | null | undefined>(
  old: T,
  patch: Partial<AcademicEvent>,
): T {
  if (!old) return old;

  const safePatch: Partial<AcademicEvent> = {};
  for (const key of SETTINGS_FIELDS) {
    if (key in patch) {
      (safePatch as Record<string, unknown>)[key] = patch[key];
    }
  }

  return { ...old, ...safePatch };
}

/** Mesma lógica de mergeEventSettingsIntoCache, mas operando no envelope do cache. */
export function mergeEventSettingsEnvelope<T extends EventDetailQueryData | null | undefined>(
  old: T,
  patch: Partial<AcademicEvent>,
): T {
  if (!old) return old;
  return { ...old, data: mergeEventSettingsIntoCache(old.data ?? null, patch) };
}
