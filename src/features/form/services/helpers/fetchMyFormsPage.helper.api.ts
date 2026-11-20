import { PaginatedResult } from "@/shared/types/api/pagination.types";
import {
  FormOverviewItem,
  MyFormScope,
  MyFormsMeta,
} from "@/features/form/types/form.item.types";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

interface FetchMyFormsPageArgs {
  pageParam: number;
  limit: number;
  extraQuery?: {
    scope?: MyFormScope;
    sort?: string;
    search?: string;
    status?: string;
    visibility?: string;
    // Só tem efeito com scope:"project" — filtra pra forms type:"event" que
    // o usuário atual já editou ao menos uma vez (não simplesmente "de um
    // evento em que participa"). Pedido de backend em RDN-3O; até existir,
    // o parâmetro é ignorado e o resultado fica mais amplo do que deveria.
    editedByMe?: boolean;
    editingNow?: boolean;
    withOpenRevision?: boolean;
    excludeFormId?: string;
  };
}

export async function fetchMyFormsPage({
  pageParam,
  limit,
  extraQuery,
}: FetchMyFormsPageArgs): Promise<PaginatedResult<FormOverviewItem, MyFormsMeta>> {
  const { scope, ...restExtra } = extraQuery ?? {};

  const query: Record<string, unknown> = {
    scope: scope ?? "all",
    page: pageParam,
    limit,
    ...restExtra,
  };

  return fetchPagination<FormOverviewItem, MyFormsMeta>({
    endpoint: MY_FORM_ENDPOINTS.GET_MY_FORMS,
    query,
  });
}
