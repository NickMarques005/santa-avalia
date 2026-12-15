import { makeRequest } from "@/resources/api/MakeRequest";
import { GOOGLE_FORMS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { GOOGLE_ACCESS_TOKEN_HEADER } from "@/resources/google/GoogleFormsConfig";
import { Response } from "@/shared/types/api/response.types";
import type { Form } from "@/shared/types/form/form.types";
import type { GoogleFormExportResult } from "@/shared/types/google-forms/google-export.types";
import type { GoogleFormImportDraftResult } from "@/shared/types/google-forms/google-import.types";

// Função assíncrona pura (não hook) — chamada de dentro de
// useFormInsertion, que roda fora da árvore de queries do React Query, num
// fluxo disparado por evento. Mesmo padrão de fetchFormByIdApi em
// formBuilder.api.ts. O backend já devolve o form mapeado pro tipo `Form`
// do produto — nenhum
// tipo de "forma bruta do Google" precisa existir no frontend.
export async function fetchGoogleFormByIdApi(
  formId: string,
  googleAccessToken: string
): Promise<Form> {
  const res = await makeRequest<Response<Form>>({
    endpoint: GOOGLE_FORMS_ENDPOINTS.GET_BY_ID(formId),
    method: "GET",
    headers: { [GOOGLE_ACCESS_TOKEN_HEADER]: googleAccessToken },
  });
  if (!res.data) {
    console.error("[GoogleForms] Resposta sem dados para o form", { formId, res });
    throw new Error(res.error || res.message || "Formulário do Google não encontrado");
  }
  return res.data;
}

// Importa N Google Forms como rascunhos próprios (1 rascunho por form). Tolerante
// por form, igual à exportação: só rejeita se a requisição inteira falhar.
export async function importGoogleFormsAsDraftsApi(
  googleFormIds: string[],
  googleAccessToken: string
): Promise<GoogleFormImportDraftResult[]> {
  const res = await makeRequest<Response<GoogleFormImportDraftResult[]>>({
    endpoint: GOOGLE_FORMS_ENDPOINTS.IMPORT,
    method: "POST",
    data: { formIds: googleFormIds },
    headers: { [GOOGLE_ACCESS_TOKEN_HEADER]: googleAccessToken },
  });
  if (!res.data) {
    throw new Error(res.error || res.message || "Falha ao importar formulários do Google");
  }
  return res.data;
}

// Exportação (Parte C) — cria 1 Google Form real por id enviado. Tolerante
// por form (ver GoogleFormExportResult.success) — nunca rejeita a promise
// por causa de 1 form que falhou dentro do lote, só se a requisição inteira
// falhar (ex: token de escrita inválido).
export async function exportFormsToGoogleFormsApi(
  formIds: string[],
  googleAccessToken: string,
  includeBanner = true
): Promise<GoogleFormExportResult[]> {
  const res = await makeRequest<Response<GoogleFormExportResult[]>>({
    endpoint: GOOGLE_FORMS_ENDPOINTS.EXPORT,
    method: "POST",
    data: { formIds, includeBanner },
    headers: { [GOOGLE_ACCESS_TOKEN_HEADER]: googleAccessToken },
  });
  if (!res.data) {
    throw new Error(res.error || res.message || "Falha ao exportar formulários para o Google");
  }
  return res.data;
}

// Mesmo contrato de exportFormsToGoogleFormsApi, pra Form_Template.
export async function exportFormTemplatesToGoogleFormsApi(
  templateIds: string[],
  googleAccessToken: string,
  includeBanner = true
): Promise<GoogleFormExportResult[]> {
  const res = await makeRequest<Response<GoogleFormExportResult[]>>({
    endpoint: GOOGLE_FORMS_ENDPOINTS.EXPORT_TEMPLATES,
    method: "POST",
    data: { templateIds, includeBanner },
    headers: { [GOOGLE_ACCESS_TOKEN_HEADER]: googleAccessToken },
  });
  if (!res.data) {
    throw new Error(res.error || res.message || "Falha ao exportar templates para o Google");
  }
  return res.data;
}
