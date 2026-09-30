import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { SETTINGS_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { Response } from "@/shared/types/api/response.types";
import {
  NOTIFICATION_CATEGORIES,
  NotificationPreferences,
  UpdateNotificationPreferencesValues,
} from "@/features/settings/types/notificationPreferences.types";
import { NOTIFICATION_PREFERENCES_QUERY_KEY } from "./getNotificationPreferences";

type QueryData = Response<NotificationPreferences>;

/** Aplica o patch sobre o cache — usado no update otimista (o switch responde na hora). */
const applyPatch = (current: NotificationPreferences, patch: UpdateNotificationPreferencesValues): NotificationPreferences => ({
  pushEnabled: patch.pushEnabled ?? current.pushEnabled,
  categories: Object.fromEntries(
    NOTIFICATION_CATEGORIES.map((category) => [
      category,
      { ...current.categories[category], ...(patch.categories?.[category] ?? {}) },
    ]),
  ) as NotificationPreferences["categories"],
});

export const useUpdateNotificationPreferences = () => {
  const queryClient = useQueryClient();

  return useRequestMutation<QueryData, Error, UpdateNotificationPreferencesValues, { previous?: QueryData }>({
    requestConfig: (values) => ({
      endpoint: SETTINGS_ENDPOINTS.UPDATE_NOTIFICATION_PREFERENCES,
      method: "PATCH",
      data: values,
    }),
    onMutate: async (values) => {
      await queryClient.cancelQueries({ queryKey: [...NOTIFICATION_PREFERENCES_QUERY_KEY] });
      const previous = queryClient.getQueryData<QueryData>([...NOTIFICATION_PREFERENCES_QUERY_KEY]);
      if (previous?.data) {
        queryClient.setQueryData<QueryData>([...NOTIFICATION_PREFERENCES_QUERY_KEY], {
          ...previous,
          data: applyPatch(previous.data, values),
        });
      }
      return { previous };
    },
    onError: (_error, _values, context) => {
      if (context?.previous) {
        queryClient.setQueryData<QueryData>([...NOTIFICATION_PREFERENCES_QUERY_KEY], context.previous);
      }
    },
    onSuccess: (response) => {
      // A resposta do servidor é a verdade (ex.: `account.inApp` nunca desliga).
      if (response.data) queryClient.setQueryData<QueryData>([...NOTIFICATION_PREFERENCES_QUERY_KEY], response);
    },
  });
};
