import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { RequestStatusFilterType } from "@/features/request/types/request.types";
import { LuClock, LuCircleCheck, LuTimerOff } from "react-icons/lu";

export const requestStatusFilterOptions: SelectDropdownOption<RequestStatusFilterType>[] =
  [
    { value: "pending",  label: "Não respondidos", icon: LuClock },
    { value: "answered", label: "Respondidos",     icon: LuCircleCheck },
    { value: "expired",  label: "Expirados",       icon: LuTimerOff },
  ];