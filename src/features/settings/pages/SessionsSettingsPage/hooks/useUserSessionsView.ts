import { useMemo, useState } from "react";
import { LuLogOut } from "react-icons/lu";
import {
  useGetUserSessions,
  useRevokeAllUserSessionsExceptCurrent,
  useRevokeUserSession,
} from "@/features/settings/services/session";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { SessionViewModel } from "../types";
import { buildSessionViewModels } from "../utils/session.format";

const errorMessage = (e: unknown, fallback: string) => (e instanceof Error && e.message ? e.message : fallback);

export const useUserSessionsView = () => {
  const { data, isLoading, isError, refetch } = useGetUserSessions();
  const revokeSession = useRevokeUserSession();
  const revokeOthers = useRevokeAllUserSessionsExceptCurrent();
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);

  const sessions = useMemo(() => buildSessionViewModels(data?.data ?? []), [data]);
  const currentSession = sessions.find((session) => session.isCurrent);
  const otherSessions = useMemo(() => sessions.filter((session) => !session.isCurrent), [sessions]);
  // Derivada da lista (não uma cópia): some sozinha quando a sessão é encerrada.
  const selectedSession = sessions.find((session) => session.sessionId === selectedSessionId) ?? null;

  const handleRevokeSession = (session: SessionViewModel) =>
    confirmAndRun(
      async () => {
        setSelectedSessionId(null);
        try {
          await revokeSession.mutateAsync({ sessionId: session.sessionId });
          success(`${session.title} foi desconectado da sua conta.`, "Sessão encerrada");
        } catch (e) {
          error(errorMessage(e, "Não foi possível encerrar a sessão."));
        }
      },
      {
        title: "Encerrar sessão?",
        description: `Encerrar a sessão em ${session.title}? Esse dispositivo será desconectado imediatamente.`,
        confirmText: "Encerrar sessão",
        danger: true,
        icon: LuLogOut,
      },
    );

  const handleRevokeOthers = () => {
    const count = otherSessions.length;
    return confirmAndRun(
      async () => {
        setSelectedSessionId(null);
        try {
          await revokeOthers.mutateAsync();
          success("Os outros dispositivos foram desconectados da sua conta.", "Sessões encerradas");
        } catch (e) {
          error(errorMessage(e, "Não foi possível encerrar as outras sessões."));
        }
      },
      {
        title: "Encerrar outras sessões?",
        description:
          count === 1
            ? "Encerrar a outra sessão? O outro dispositivo será desconectado."
            : `Encerrar ${count} outras sessões? Todos os outros dispositivos serão desconectados.`,
        confirmText: count === 1 ? "Encerrar sessão" : "Encerrar sessões",
        danger: true,
        icon: LuLogOut,
      },
    );
  };

  return {
    currentSession,
    otherSessions,
    selectedSession,
    isLoading,
    isError,
    refetch,
    isRevoking: revokeSession.isPending || revokeOthers.isPending,
    isRevokingOthers: revokeOthers.isPending,
    openDetails: setSelectedSessionId,
    closeDetails: () => setSelectedSessionId(null),
    handleRevokeSession,
    handleRevokeOthers,
    confirmationProps,
  };
};
