import React, { useCallback, useEffect, useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { PublicEventDetailsContext } from "./PublicEventDetailsContext";
import type {
  PublicEventDetailsContextValue,
  PublicEventDetailsProviderProps,
} from "./types";
import { useGetPublicEvent } from "@/features/events/services/public";
import { PublicEventPaths } from "@/features/main/constants/publicEventPaths";
import { replacePublicSlug } from "@/features/main/helpers/publicSlug.helper";
import { getPublicErrorKind } from "@/shared/utils/server/publicRequestError";
import { usePageTitle } from "@/shared/hooks/ui/usePageTitle";

export const PublicEventDetailsProvider: React.FC<PublicEventDetailsProviderProps> = ({
  children,
}) => {
  const { slug } = useParams<{ slug?: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const query = useGetPublicEvent({ slug });
  const eventDetails = query.data ?? null;
  const canonicalSlug = eventDetails?.canonicalSlug ?? null;

  // Slug antigo: a API responde 200 com o slug vigente (SPA não segue 301). Troca a URL preservando a aba e a
  // query — num lugar só, para todas as sub-rotas do detalhe.
  useEffect(() => {
    if (!slug || !canonicalSlug || canonicalSlug === slug) return;
    const pathname = replacePublicSlug(location.pathname, PublicEventPaths.ROOT, slug, canonicalSlug);
    if (pathname === location.pathname) return;
    navigate({ pathname, search: location.search, hash: location.hash }, { replace: true });
  }, [slug, canonicalSlug, location.pathname, location.search, location.hash, navigate]);

  usePageTitle(eventDetails?.name);

  const { refetch: queryRefetch } = query;
  const refetch = useCallback(() => {
    void queryRefetch();
  }, [queryRefetch]);

  const value = useMemo<PublicEventDetailsContextValue>(
    () => ({
      slug: slug ?? null,
      eventDetails,
      isLoading: !!slug && query.isPending,
      error: query.error ?? null,
      // Sem slug na URL não há o que buscar: mesmo estado de "não encontrado".
      notFound: !slug || (!eventDetails && getPublicErrorKind(query.error) === "not_found"),
      isRefetching: query.isRefetching,
      refetch,
    }),
    [slug, eventDetails, query.isPending, query.error, query.isRefetching, refetch],
  );

  return (
    <PublicEventDetailsContext.Provider value={value}>
      {children}
    </PublicEventDetailsContext.Provider>
  );
};

PublicEventDetailsProvider.displayName = "PublicEventDetailsProvider";
