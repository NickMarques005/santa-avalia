import { useEffect, useState } from "react";
import { UserInvitationData } from "@/shared/types/features/invitation/userInvitation.types";
import { mockUserInvitations } from "@/shared/mocks/userInvitationMockData";

interface UseInvitationDetailsReturn {
  invitation: UserInvitationData | null;
  isLoading: boolean;
  isNotFound: boolean;
  refresh: () => void;
}

export const useInvitationDetails = (
  invitationId: string,
): UseInvitationDetailsReturn => {
  const [invitation, setInvitation] = useState<UserInvitationData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!invitationId) return;

    let cancelled = false;

    const load = async () => {
      setIsLoading(true);
      setIsNotFound(false);

      try {
        // TODO: substituir por chamada real quando o endpoint estiver pronto
        // const data = await fetchInvitation(invitationId);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const data = mockUserInvitations.find((inv) => inv.id === invitationId) ?? null;

        if (cancelled) return;

        if (!data) {
          setIsNotFound(true);
          setInvitation(null);
        } else {
          setInvitation(data);
        }
      } catch (err) {
        if (cancelled) return;
        console.error("[useInvitationDetails] Erro ao carregar convite:", err);
        setIsNotFound(true);
        setInvitation(null);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [invitationId, refreshKey]);

  const refresh = () => setRefreshKey((k) => k + 1);

  return { invitation, isLoading, isNotFound, refresh };
};