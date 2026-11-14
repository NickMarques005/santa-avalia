import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "@/resources/api/MakeRequest";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { ADMIN_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type {
  StorageBrowseQuery,
  StorageBrowseResult,
  StorageDeleteResult,
  StorageFilesPage,
  StorageFileUsages,
  StorageFilesQuery,
  StorageOrphanScan,
  StorageOverview,
} from "@/features/admin/types/adminOperations.types";

export const ADMIN_STORAGE_QUERY_KEY = ["admin", "storage"] as const;

const unwrap = <T>(payload: Response<T>): T => {
  if (!payload.success || payload.data === undefined) {
    throw new Error(payload.error || payload.message || "Erro na requisição");
  }
  return payload.data;
};

export function useGetStorageOverview() {
  return useQuery<StorageOverview, Error>({
    queryKey: [...ADMIN_STORAGE_QUERY_KEY, "overview"],
    queryFn: async () =>
      unwrap(await makeRequest<Response<StorageOverview>>({ endpoint: ADMIN_ENDPOINTS.GET_STORAGE_OVERVIEW, method: "GET" })),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  });
}

// Pede ao servidor para recontar o bucket (ignora o cache de 5 min dele).
export async function refreshStorageOverview(): Promise<StorageOverview> {
  return unwrap(
    await makeRequest<Response<StorageOverview>>({
      endpoint: ADMIN_ENDPOINTS.GET_STORAGE_OVERVIEW,
      method: "GET",
      queryParams: { refresh: true },
    }),
  );
}

// Uma pasta por vez (aba Navegar); mantém a tela anterior enquanto busca/ordenação/página mudam.
export function useBrowseStorage(query: StorageBrowseQuery) {
  return useQuery<StorageBrowseResult, Error>({
    queryKey: [...ADMIN_STORAGE_QUERY_KEY, "browse", query],
    queryFn: async () =>
      unwrap(await makeRequest<Response<StorageBrowseResult>>({ endpoint: ADMIN_ENDPOINTS.BROWSE_STORAGE, method: "GET", queryParams: { ...query } })),
    placeholderData: keepPreviousData,
    refetchOnWindowFocus: false,
  });
}

// Onde o arquivo é usado: varre o banco no servidor, então só roda para o arquivo aberto no painel.
export function useStorageFileUsages(key: string | undefined) {
  return useQuery<StorageFileUsages, Error>({
    queryKey: [...ADMIN_STORAGE_QUERY_KEY, "usages", key],
    queryFn: async () =>
      unwrap(await makeRequest<Response<StorageFileUsages>>({ endpoint: ADMIN_ENDPOINTS.GET_STORAGE_FILE_USAGES, method: "GET", queryParams: { key } })),
    enabled: Boolean(key),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: 0,
  });
}

// Lista plana (tabela "Arquivos" da visão geral); mantém a página anterior na tela enquanto a próxima carrega.
export function useListStorageFiles(query: StorageFilesQuery) {
  return useQuery<StorageFilesPage, Error>({
    queryKey: [...ADMIN_STORAGE_QUERY_KEY, "files", query],
    queryFn: async () =>
      unwrap(await makeRequest<Response<StorageFilesPage>>({ endpoint: ADMIN_ENDPOINTS.LIST_STORAGE_FILES, method: "GET", queryParams: { ...query } })),
    placeholderData: keepPreviousData,
    refetchOnWindowFocus: false,
  });
}

// A varredura lê o banco inteiro (o servidor guarda 10 min): a página de Arquivos a pede ao abrir porque alimenta o
// status "Em uso / Sem uso" e o contador de arquivos sem uso.
export function useScanStorageOrphans(enabled = true) {
  return useQuery<StorageOrphanScan, Error>({
    queryKey: [...ADMIN_STORAGE_QUERY_KEY, "orphans"],
    queryFn: async () =>
      unwrap(await makeRequest<Response<StorageOrphanScan>>({ endpoint: ADMIN_ENDPOINTS.SCAN_STORAGE_ORPHANS, method: "GET" })),
    enabled,
    staleTime: 10 * 60_000,
    refetchOnWindowFocus: false,
    retry: 0,
  });
}

export async function rescanStorageOrphans(): Promise<StorageOrphanScan> {
  return unwrap(
    await makeRequest<Response<StorageOrphanScan>>({
      endpoint: ADMIN_ENDPOINTS.SCAN_STORAGE_ORPHANS,
      method: "GET",
      queryParams: { refresh: true },
    }),
  );
}

export async function getStorageSignedUrl(key: string): Promise<string> {
  const data = unwrap(
    await makeRequest<Response<{ url: string }>>({
      endpoint: ADMIN_ENDPOINTS.GET_STORAGE_SIGNED_URL,
      method: "GET",
      queryParams: { key },
    }),
  );
  return data.url;
}

// Resolução real: carrega o original (a prévia do CDN é redimensionada). Só roda para a imagem aberta no painel.
export function useStorageImageSize(key: string, enabled: boolean) {
  return useQuery<{ width: number; height: number }, Error>({
    queryKey: [...ADMIN_STORAGE_QUERY_KEY, "image-size", key],
    queryFn: async () => {
      const img = new Image();
      img.src = await getStorageSignedUrl(key);
      await img.decode();
      return { width: img.naturalWidth, height: img.naturalHeight };
    },
    enabled,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    retry: 0,
  });
}

type DeleteVariables ={ keys: string[]; force?: boolean };

export function useDeleteStorageFiles() {
  const queryClient = useQueryClient();
  return useRequestMutation<Response<StorageDeleteResult>, DefaultRequestError, DeleteVariables>({
    requestConfig: (variables) => ({ endpoint: ADMIN_ENDPOINTS.DELETE_STORAGE_FILES, method: "DELETE", data: variables }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [...ADMIN_STORAGE_QUERY_KEY] }),
  });
}
