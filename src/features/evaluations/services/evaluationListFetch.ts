import { makeRequest } from "@/resources/api/MakeRequest";
import type { Response } from "@/shared/types/api/response.types";
import type { EvaluationApiListItem } from "@/features/evaluations/types/evaluation.item.types";

interface PageMeta {
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
}

const PAGE_LIMIT = 100; // máximo do servidor
const MAX_PAGES = 5; // teto de segurança (500 avaliações) — acima disso a lista vira paginada de verdade

type QueryParams = Record<string, string | number | boolean | undefined>;

// Carrega TODAS as páginas de uma listagem de avaliações (cada página já vem com nomes resolvidos e sem respostas).
// As telas filtram/ordenam/contam no cliente sobre essa lista; o teto evita varrer o evento inteiro por engano.
export async function fetchAllEvaluationPages(
  endpoint: string,
  params: QueryParams = {},
): Promise<EvaluationApiListItem[]> {
  const all: EvaluationApiListItem[] = [];
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const response = await makeRequest<Response<EvaluationApiListItem[], PageMeta>>({
      endpoint,
      queryParams: { ...params, page, limit: PAGE_LIMIT },
    });
    const items = response.data ?? [];
    all.push(...items);
    if (items.length === 0 || page >= (response.meta?.totalPages ?? 1)) break;
  }
  return all;
}
