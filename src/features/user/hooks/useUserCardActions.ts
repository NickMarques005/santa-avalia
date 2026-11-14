import { useMemo } from "react";
import { LuCalendarPlus } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import { useUser } from "@/app/contexts/global/user/UserContext";
import type { AppUser } from "@/features/user/types/user.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";

export type UserCardAction = "view" | "add_to_event";

const VIEW_ACTION: ActionDropdownOption<UserCardAction> = {
  label: "Ver Perfil",
  value: "view",
  icon: FaRegUser,
};

const ADD_TO_EVENT_ACTION: ActionDropdownOption<UserCardAction> = {
  label: "Adicionar a Evento",
  value: "add_to_event",
  icon: LuCalendarPlus,
};

// "Adicionar a Evento" só faz sentido para visitante logado, sobre outro usuário ativo
// (o backend recusa alvo inativo). A elegibilidade por evento é checada no servidor.
export function useUserCardActions(target: AppUser): ActionDropdownOption<UserCardAction>[] {
  const { user: viewer } = useUser();
  const canAddToEvent =
    !!viewer && viewer.id !== target.id && (target.status ?? "active") === "active";

  return useMemo(
    () => (canAddToEvent ? [VIEW_ACTION, ADD_TO_EVENT_ACTION] : [VIEW_ACTION]),
    [canAddToEvent],
  );
}

export default useUserCardActions;
