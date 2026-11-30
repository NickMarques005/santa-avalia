import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { SessionStatusFilterValue } from "../hooks/useSessionsFilterControls";

export const sessionStatusFilterOptions: SelectDropdownOption<SessionStatusFilterValue>[] = [
  { label: "Todos os status", value: "all" },
  { label: "Futuras", value: "upcoming" },
  { label: "Em andamento", value: "ongoing" },
  { label: "Encerradas", value: "ended" },
];

export default sessionStatusFilterOptions;
