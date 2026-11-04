import type { CreateEventFormValues } from "@/features/events/constants/createEventSchema";
import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { Response } from "@/shared/types/api/response.types";

// Resposta mínima da API após criação do evento.
// O frontend só precisa de id, name e slug para navegar e exibir o toast.
// Os dados completos do evento são buscados na rota de destino.
export interface CreateEventResponse {
  id: string;
  name: string;
  slug: string;
  // membros/disciplinas/projetos do painel que o backend não conseguiu criar
  warnings?: string[];
}

type Vars = CreateEventFormValues;
type Data = Response<CreateEventResponse>;

export default function useCreateNewEvent(
  options?: Omit<
    UseMutationOptions<Data, DefaultRequestError, Vars>,
    "mutationFn"
  >,
): UseMutationResult<Data, DefaultRequestError, Vars> {
  return useRequestMutation<Data, DefaultRequestError, Vars>({
    requestConfig: (payload: Vars) => ({
      endpoint: EVENT_ENDPOINTS.CREATE_EVENT,
      method: "POST",
      data: payload,
    }),
    ...options,
  });
}
