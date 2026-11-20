import { useUser } from "@/app/contexts/global/user/UserContext";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { PRESENTATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { HomePresentations } from "../types";

const EMPTY: HomePresentations = { live: [], upcoming: null, actions: [], recent: [], lastResult: null };

/** Dados da seção de apresentações do Home (GET presentations/me/home). */
export function useHomePresentations() {
  const { user } = useUser();

  // Mesma regra do back (POST /presentations): só gerente/administrador criam.
  const canCreate = user?.role === "gerente" || user?.role === "administrador";

  const query = useRequestQuery<Response<HomePresentations>, HomePresentations | undefined>(
    ["presentations", "me", "home"],
    { endpoint: PRESENTATION_ENDPOINTS.MY_HOME },
    { staleTime: 1000 * 30, select: (res) => res.data },
  );

  return { data: query.data ?? EMPTY, canCreate, isLoading: query.isLoading };
}
