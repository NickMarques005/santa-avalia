import { useEffect, useRef, useState, useCallback } from "react";
import { useGetCollaborators } from "@/resources/api/services/user/useGetCollaborators.api";
import { useGetSuggestedCollaborators } from "@/resources/api/services/user/useGetSuggestedCollaborators.api";
import type { AppUser } from "@/features/user/types/user.types";
import { PaginatedResult } from "@/shared/types/api/pagination.types";

type UseCollaboratorsServiceArgs = {
  search?: string;
  limit?: number;
  searchEnabled?: boolean;
  suggestedEnabled?: boolean;
};

function shallowEqualUser(a?: AppUser, b?: AppUser) {
  if (!a || !b) return false;
  const keys = Object.keys(a) as Array<keyof AppUser>;
  for (const k of keys) {
    const va = a[k];
    const vb = b[k];
    if (typeof va === "object" && va !== null) continue;
    if (typeof vb === "object" && vb !== null) continue;
    if (va !== vb) return false;
  }
  return true;
}

function flattenPages(pages?: PaginatedResult<AppUser>[]) {
  return pages?.flatMap(p => p.data ?? []) ?? [];
}

/**
 * Normaliza/chave canônica:
 * - se id existe => "id:<stringified>"
 * - else if username => "username:<lower>"
 * - else if email => "email:<lower>"
 */
const canonicalKey = (u: AppUser): string | null => {
  if (u.id !== undefined && u.id !== null) return `id:${String(u.id)}`;
  if (u.username) return `username:${String(u.username).toLowerCase()}`;
  if (u.email) return `email:${String(u.email).toLowerCase()}`;
  return null;
};

export function useCollaboratorService({
  search = "",
  limit = 10,
  searchEnabled = true,
  suggestedEnabled = true,
}: UseCollaboratorsServiceArgs) {
  const collaboratorsQuery = useGetCollaborators({ search, limit, enabled: searchEnabled });
  const suggestedQuery = useGetSuggestedCollaborators({ search, limit, enabled: suggestedEnabled });

  // mapas estáveis
  const collaboratorsMap = useRef<Map<string, AppUser>>(new Map());
  const suggestedMap = useRef<Map<string, AppUser>>(new Map());

  // estado para render
  const [collaborators, setCollaborators] = useState<AppUser[]>([]);
  const [suggested, setSuggested] = useState<AppUser[]>([]);

  // FUNÇÃO GENÉRICA que atualiza um map e retorna array estável (reaproveita referência quando possível)
  const buildStableFromIncoming = useCallback(
    (incoming: AppUser[], mapRef: React.RefObject<Map<string, AppUser>>) => {
      const map = mapRef.current;
      const result: AppUser[] = [];

      for (const user of incoming) {
        const key = canonicalKey(user);
        if (!key) continue;

        const existing = map.get(key);
        if (existing) {
          // se conteúdo primitivo igual -> reaproveita referência
          if (shallowEqualUser(existing, user)) {
            result.push(existing);
          } else {
            // mudou -> substitui e mantém a nova referência
            map.set(key, user);
            result.push(user);
          }
        } else {
          // novo -> adiciona
          map.set(key, user);
          result.push(user);
        }
      }
      /*
      // debug: mostrar chaves do map
      // (apenas em dev para não poluir logs em produção)
      if (process.env.NODE_ENV !== "production") {
        console.log(`[useCollaboratorService] map keys (${Array.from(map.keys()).length}):`, Array.from(map.keys()));
      }
      */
      return result;
    },
    []
  );

  // efeito: colaboradores
  useEffect(() => {
    const incoming = flattenPages(collaboratorsQuery.data?.pages);

    // quando a busca muda, limpa o mapa pra evitar misturar resultados de buscas diferentes
    // (isso reproduz a lógica original, mas de forma explícita e simples)
    // not: se preferir concatenar páginas em scroll infinito, remova essa limpeza
    // e só reaplique o merge sem limpar.
    if (!search) {
      // opção: se busca vazia → não limpa (escolha de UX). Aqui mantemos simples e limpamos.
    }
    // se a query retornou nada e ainda está carregando, não mexemos
    if (incoming.length === 0 && collaboratorsQuery.isFetching) return;

    collaboratorsMap.current = new Map(collaboratorsMap.current); // mantém referência segura
    const arr = buildStableFromIncoming(incoming, { current: collaboratorsMap.current });
    setCollaborators(arr);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collaboratorsQuery.data?.pages, collaboratorsQuery.isFetching, search]);

  // efeito: suggested collaborators
  useEffect(() => {
    const incoming = flattenPages(suggestedQuery.data?.pages);
    if (incoming.length === 0 && suggestedQuery.isFetching) return;
    suggestedMap.current = new Map(suggestedMap.current);
    const arr = buildStableFromIncoming(incoming, { current: suggestedMap.current });
    setSuggested(arr);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [suggestedQuery.data?.pages, suggestedQuery.isFetching, search]);

  const resetCollaborators = useCallback(() => {
    collaboratorsMap.current.clear();
    setCollaborators([]);
  }, []);

  const resetSuggested = useCallback(() => {
    suggestedMap.current.clear();
    setSuggested([]);
  }, []);

  return {
    collaborators,
    suggestedCollaborators: suggested,

    // paginação / queries
    fetchNextCollaboratorsPage: collaboratorsQuery.fetchNextPage,
    hasMoreCollaborators: Boolean(collaboratorsQuery.hasNextPage),
    isFetchingNextCollaboratorsPage: collaboratorsQuery.isFetchingNextPage,

    fetchNextSuggestedCollaboratorsPage: suggestedQuery.fetchNextPage,
    hasMoreSuggestedCollaborators: Boolean(suggestedQuery.hasNextPage),
    isFetchingNextSuggestedCollaboratorsPage: suggestedQuery.isFetchingNextPage,

    refetchCollaborators: collaboratorsQuery.refetch,
    refetchSuggested: suggestedQuery.refetch,

    isCollaboratorsLoading: collaboratorsQuery.isLoading,
    isSuggestedCollaboratorsLoading: suggestedQuery.isLoading,

    collaboratorsQuery,
    suggestedQuery,

    resetCollaborators,
    resetSuggested,
  };
}