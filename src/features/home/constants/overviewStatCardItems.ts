import { LuCalendarFold, LuBadgeCheck } from "react-icons/lu";
import { MdHistory } from "react-icons/md";
import { FiFileText } from "react-icons/fi";
import { OverviewStatCardItem } from "../overview/types/overview-stats.types";

export const overviewStatCardItems: OverviewStatCardItem[] = [
    {
        icon: LuCalendarFold,
        title: "Próximos Eventos",
        value: "2",
        label: "eventos futuros",
        detail: "Próximo: Semana da Engenharia",
        buttonLabel: "Ver meus eventos",
        onButtonClick: () => {},
        variant: "red",
    },
    {
        icon: MdHistory,
        title: "Eventos Recentes",
        value: "1",
        label: "evento concluído",
        detail: "Último: Hackathon de Computação",
        buttonLabel: "Ver anteriores",
        onButtonClick: () => {},
        variant: "default",
    },
    {
        icon: FiFileText,
        title: "Avaliações Pendentes",
        value: "3",
        label: "pendentes",
        detail: "Evento: Semana de Engenharia",
        buttonLabel: "Ir para avaliações",
        onButtonClick: () => {},
        variant: "default",
    },
    {
        icon: LuBadgeCheck,
        title: "Avaliações Concluídas",
        value: "8",
        label: "concluídas",
        detail: "Hackathon de Computação",
        buttonLabel: "Ver avaliações",
        onButtonClick: () => {},
        variant: "default",
    },
];