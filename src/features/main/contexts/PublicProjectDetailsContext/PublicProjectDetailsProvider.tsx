import React, { useCallback, useEffect, useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { PublicProjectDetailsContext } from "./PublicProjectDetailsContext";
import type {
  PublicProjectDetailsContextValue,
  PublicProjectDetailsProviderProps,
} from "./types";
import { useGetPublicProject } from "@/features/projects/services/public";
import { PublicProjectPaths } from "@/features/main/constants/publicProjectPaths";
import { replacePublicSlug } from "@/features/main/helpers/publicSlug.helper";
import { getPublicErrorKind } from "@/shared/utils/server/publicRequestError";
import { usePageTitle } from "@/shared/hooks/ui/usePageTitle";

export const PublicProjectDetailsProvider: React.FC<PublicProjectDetailsProviderProps> = ({
  children,
}) => {
  const { slug } = useParams<{ slug?: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const query = useGetPublicProject({ slug });
  const projectDetails = query.data ?? null;
  const canonicalSlug = projectDetails?.canonicalSlug ?? null;

  // Slug antigo: a API responde 200 com o slug vigente (SPA não segue 301). Troca a URL preservando a query.
  useEffect(() => {
    if (!slug || !canonicalSlug || canonicalSlug === slug) return;
    const pathname = replacePublicSlug(location.pathname, PublicProjectPaths.ROOT, slug, canonicalSlug);
    if (pathname === location.pathname) return;
    navigate({ pathname, search: location.search, hash: location.hash }, { replace: true });
  }, [slug, canonicalSlug, location.pathname, location.search, location.hash, navigate]);

  usePageTitle(projectDetails ? `${projectDetails.name} — ${projectDetails.event.name}` : null);

  const { refetch: queryRefetch } = query;
  const refetch = useCallback(() => {
    void queryRefetch();
  }, [queryRefetch]);

  const value = useMemo<PublicProjectDetailsContextValue>(
    () => ({
      slug: slug ?? null,
      projectDetails,
      isLoading: !!slug && query.isPending,
      error: query.error ?? null,
      // Sem slug na URL não há o que buscar: mesmo estado de "não encontrado".
      notFound: !slug || (!projectDetails && getPublicErrorKind(query.error) === "not_found"),
      isRefetching: query.isRefetching,
      refetch,
    }),
    [slug, projectDetails, query.isPending, query.error, query.isRefetching, refetch],
  );

  return (
    <PublicProjectDetailsContext.Provider value={value}>
      {children}
    </PublicProjectDetailsContext.Provider>
  );
};

PublicProjectDetailsProvider.displayName = "PublicProjectDetailsProvider";
