import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { TEMPLATE_DISCIPLINE_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import { UseMutationOptions, useQueryClient } from "@tanstack/react-query";

export interface SetTemplateDisciplineVisibilityVars {
  id: string;
  visibility: "shared" | "global";
}

// PATCH .../:id/visibility — só promove (personal→shared: dono/admin;
// qualquer→global: admin only), nunca rebaixa (regra do backend).
export function useSetTemplateDisciplineVisibility(
  options?: UseMutationOptions<TemplateDiscipline, Error, SetTemplateDisciplineVisibilityVars>,
) {
  const queryClient = useQueryClient();
  return useRequestMutation<TemplateDiscipline, SetTemplateDisciplineVisibilityVars>({
    requestConfig: ({ id, visibility }) => ({
      endpoint: TEMPLATE_DISCIPLINE_ENDPOINTS.SET_VISIBILITY(id),
      method: "PATCH",
      data: { visibility },
    }),
    onSuccess: (data, variables, ...rest) => {
      queryClient.invalidateQueries({ queryKey: ["template-disciplines"] });
      if (variables?.id) queryClient.invalidateQueries({ queryKey: ["template-discipline", variables.id] });
      (options?.onSuccess as (...args: unknown[]) => unknown)?.(data, variables, ...rest);
    },
    ...options,
  });
}
