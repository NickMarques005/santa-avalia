import { useEffect, useState, useCallback } from "react";
import { CompactAppUser } from "@/features/user/types/user.types";
import { mockFetchCollaboratorsByEvent } from "@/shared/mocks/publicEventCollaboratorsMockData";

export interface UseEventCollaboratorsReturn {
  collaborators: CompactAppUser[];
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  refetch: () => void;
}

export function useEventCollaboratorsBehavior(
  eventId: string | undefined
): UseEventCollaboratorsReturn {
  const [collaborators, setCollaborators] = useState<CompactAppUser[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchCollaborators = useCallback(async () => {
    if (!eventId) return;
    setIsLoading(true);
    setIsError(false);
    setErrorMessage(null);
    try {
      const data = await mockFetchCollaboratorsByEvent(eventId);
      setCollaborators(data);
    } catch (err) {
      setIsError(true);
      setErrorMessage(
        err instanceof Error ? err.message : "Erro ao carregar colaboradores."
      );
    } finally {
      setIsLoading(false);
    }
  }, [eventId]);

  useEffect(() => {
    fetchCollaborators();
  }, [fetchCollaborators]);

  return { collaborators, isLoading, isError, errorMessage, refetch: fetchCollaborators };
}