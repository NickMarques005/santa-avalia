import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { PublicProjectDetailsContext } from "./PublicProjectDetailsContext";
import type {
  PublicProjectDetailsContextValue,
  PublicProjectDetailsProviderProps,
} from "./types";
import { PublicProjectDetails } from "@/shared/types/features/project/public-project.types";
import { mockFetchPublicProjectById } from "@/shared/mocks/publicProjectDetailsMockData";

export const PublicProjectDetailsProvider: React.FC<PublicProjectDetailsProviderProps> = ({
  children,
}) => {
  const { id: projectId } = useParams<{ id?: string }>();

  const [projectDetails, setProjectDetails] = useState<PublicProjectDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchCounterRef = useRef(0);

  const fetchDetails = useCallback(async () => {
    if (!projectId) {
      setIsLoading(false);
      setError(new Error("ID do projeto não encontrado na URL."));
      return;
    }

    const currentId = ++fetchCounterRef.current;

    setIsLoading(true);
    setError(null);
    setProjectDetails(null);

    try {
      // Substituir por: GET /api/projects/public/:id
      const data = await mockFetchPublicProjectById(projectId);

      if (fetchCounterRef.current !== currentId) return;
      setProjectDetails(data);
    } catch (err) {
      if (fetchCounterRef.current !== currentId) return;
      setError(err instanceof Error ? err : new Error(String(err)));
      setProjectDetails(null);
    } finally {
      if (fetchCounterRef.current === currentId) {
        setIsLoading(false);
      }
    }
  }, [projectId]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  const refetch = useCallback(async () => {
    await fetchDetails();
  }, [fetchDetails]);

  const value = useMemo<PublicProjectDetailsContextValue>(
    () => ({
      projectId: projectId ?? null,
      projectDetails,
      isLoading,
      error,
      refetch,
    }),
    [projectId, projectDetails, isLoading, error, refetch]
  );

  return (
    <PublicProjectDetailsContext.Provider value={value}>
      {children}
    </PublicProjectDetailsContext.Provider>
  );
};

PublicProjectDetailsProvider.displayName = "PublicProjectDetailsProvider";