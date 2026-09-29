import { useQueryClient } from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";

export interface DeleteMyFormVars {
  formId: string;
}

export function useDeleteMyForm() {
  const queryClient = useQueryClient();

  return useRequestMutation<void, DeleteMyFormVars>({
    requestConfig: ({ formId }) => ({
      endpoint: MY_FORM_ENDPOINTS.DELETE(formId),
      method: "DELETE",
    }),
    onSuccess: (_data, { formId }) => {
      queryClient.invalidateQueries({ queryKey: ["forms", "my"] });
      queryClient.removeQueries({ queryKey: ["forms", "my", formId] });
    },
  });
}

export default useDeleteMyForm;
