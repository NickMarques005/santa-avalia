import { useQueryClient } from "@tanstack/react-query";
import { UserData } from "@/features/user/types/user.types";
import { Response } from "@/shared/types/api/response.types";
import { useCompleteWelcomePopup } from "@/resources/api/services/popups/useCompleteWelcomePopup.api";

// Atualiza o cache do usuário sem refetch
function useOptimisticWelcomeComplete() {
  const queryClient = useQueryClient();

  return () => {
    queryClient.setQueryData<Response<UserData>>(["user", "me"], (prev) => {
      if (!prev?.data) return prev;
      return {
        ...prev,
        data: {
          ...prev.data,
          staticPopups: {
            ...prev.data.staticPopups,
            welcome: { completedAt: new Date().toISOString() },
          },
        },
      };
    });
  };
}

export function useStaticPopupsService() {
  const completeWelcomeMutation = useCompleteWelcomePopup();
  const applyOptimisticComplete = useOptimisticWelcomeComplete();

  const completeWelcome = async (): Promise<void> => {
    applyOptimisticComplete(); // atualiza cache imediatamente
    await completeWelcomeMutation.mutateAsync(); // persiste no backend
  };

  return {
    welcome: {
      completeWelcome,
      isCompleting: completeWelcomeMutation.isPending,
    },
  };
}
