import type { Response } from "@/shared/types/api/response.types";

// As mutations de template respondem envelopadas (`{ success, data, message }`, ver handleSuccess no backend) —
// desembrulha pra que os services devolvam a entidade pura.
export async function unwrapResponse<T>(promise: Promise<Response<T>>, fallbackError: string): Promise<T> {
  const res = await promise;
  if (res.data === undefined) throw new Error(res.error || res.message || fallbackError);
  return res.data;
}
