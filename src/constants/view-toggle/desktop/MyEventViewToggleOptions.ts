import { ToggleOption } from "@/types/components/ToggleTypes";

export const myEventViewToggleOptions: ToggleOption[] = [
    {
        value: "grid",
        icon: <BaseIcon name="FaGrip" size={18} />,
        ariaLabel: "Visualizar em grade",
    },
    {
        value: "list",
        icon: <BaseIcon name="FaList" size={18} />,
        ariaLabel: "Visualizar em lista",
    },
    {
        value: "calendar",
        icon: <BaseIcon name="FaCalendar" size={18} />,
        ariaLabel: "Visualizar em calendário",
    },
] as const;