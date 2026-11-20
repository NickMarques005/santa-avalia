import React from "react";
import { useNavigate } from "react-router-dom";
import type { IconType } from "react-icons";
import {
    LuBadgeCheck,
    LuCalendarClock,
    LuCalendarFold,
    LuCalendarCheck,
    LuFilePen,
    LuRadio,
    LuClipboardCheck,
    LuClipboardList,
} from "react-icons/lu";
import { MdHistory } from "react-icons/md";
import { FiFileText } from "react-icons/fi";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { pluralize } from "@/shared/utils/string/pluralize";
import type { OverviewStatCardItem } from "@/features/home/types/overview-stats.types";
import type {
    HomeClosedCardKind,
    HomeEvaluationsCardKind,
    HomeEventsCardKind,
    HomeStatCard,
    HomeSummary,
} from "@/features/home/types/home-summary.types";
import styles from "./StatsCardSection.module.scss";
import OverviewStatCard from "./components/OverviewStatCard";

interface StatsCardSectionProps {
    /** Ausente enquanto carrega: os cards mostram "—". */
    stats?: HomeSummary["stats"];
}

/** Texto de cada degrau da cascata (o back escolhe o degrau; aqui só a apresentação). */
interface CardCopy {
    icon: IconType;
    title: string;
    label: [singular: string, plural: string];
    detail: (name: string | null) => string;
    buttonLabel: string;
    path: string;
}

const EVENTS_COPY: Record<HomeEventsCardKind, CardCopy> = {
    upcoming: {
        icon: LuCalendarFold,
        title: "Próximos Eventos",
        label: ["evento agendado", "eventos agendados"],
        detail: (name) => (name ? `Próximo: ${name}` : "Agendados para começar"),
        buttonLabel: "Ver meus eventos",
        path: CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
    },
    live: {
        icon: LuRadio,
        title: "Eventos em Andamento",
        label: ["acontecendo agora", "acontecendo agora"],
        detail: (name) => (name ? `Agora: ${name}` : "Nenhum agendado depois deles"),
        buttonLabel: "Ver meus eventos",
        path: CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
    },
    drafts: {
        icon: LuFilePen,
        title: "Eventos em Preparação",
        label: ["rascunho seu", "rascunhos seus"],
        detail: (name) => (name ? `Último editado: ${name}` : "Ainda não publicados"),
        buttonLabel: "Continuar editando",
        path: CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
    },
    participating: {
        icon: LuCalendarCheck,
        title: "Meus Eventos",
        label: ["evento de que participa", "eventos de que participa"],
        detail: () => "Nenhum agendado no momento",
        buttonLabel: "Ver meus eventos",
        path: CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
    },
};

const CLOSED_PERIOD_LABEL: Record<HomeClosedCardKind, string> = {
    semester: "neste semestre",
    year: "neste ano",
    all: "desde o início",
};

const EVALUATIONS_COPY: Record<HomeEvaluationsCardKind, CardCopy> = {
    pending: {
        icon: FiFileText,
        title: "Avaliações Pendentes",
        label: ["pendente", "pendentes"],
        detail: () => "Inclui as atrasadas",
        buttonLabel: "Ir para avaliações",
        path: CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS,
    },
    scheduled: {
        icon: LuCalendarClock,
        title: "Avaliações Agendadas",
        label: ["agendada", "agendadas"],
        detail: (name) => (name ? `Próxima: ${name}` : "Liberadas quando a sessão começar"),
        buttonLabel: "Ver avaliações",
        path: CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS,
    },
    forms: {
        icon: LuClipboardList,
        title: "Meus Formulários",
        label: ["formulário", "formulários"],
        detail: (name) => (name ? `Último editado: ${name}` : "Na sua biblioteca"),
        buttonLabel: "Abrir biblioteca",
        path: CompleteDesktopPaths.LIBRARY_FORMS,
    },
    clear: {
        icon: LuClipboardCheck,
        title: "Avaliações Pendentes",
        label: ["pendente", "pendentes"],
        detail: () => "Tudo em dia",
        buttonLabel: "Ver avaliações",
        path: CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS,
    },
};

const StatsCardSection: React.FC<StatsCardSectionProps> = ({ stats }) => {
    const navigate = useNavigate();
    const value = (n: number | undefined) => (n === undefined ? "—" : String(n));

    const fromCopy = (
        card: HomeStatCard<string> | undefined,
        copy: CardCopy,
        variant: OverviewStatCardItem["variant"],
    ): OverviewStatCardItem => ({
        icon: copy.icon,
        title: copy.title,
        value: value(card?.count),
        label: pluralize(card?.count ?? 0, copy.label[0], copy.label[1]),
        detail: copy.detail(card?.detail ?? null),
        buttonLabel: copy.buttonLabel,
        onButtonClick: () => navigate(copy.path),
        variant,
    });

    const closed = stats?.closedEvents;
    const closedPeriod = CLOSED_PERIOD_LABEL[closed?.kind ?? "semester"];

    const items: OverviewStatCardItem[] = [
        fromCopy(stats?.events, EVENTS_COPY[stats?.events.kind ?? "upcoming"], "red"),
        {
            icon: MdHistory,
            title: "Eventos Encerrados",
            value: value(closed?.count),
            label: pluralize(closed?.count ?? 0, `encerrado ${closedPeriod}`, `encerrados ${closedPeriod}`),
            detail: closed?.detail ? `Último: ${closed.detail}` : "Nenhum encerrado ainda",
            buttonLabel: "Ver meus eventos",
            onButtonClick: () => navigate(CompleteDesktopPaths.WORKSPACE_MY_EVENTS),
            variant: "default",
        },
        fromCopy(stats?.evaluations, EVALUATIONS_COPY[stats?.evaluations.kind ?? "pending"], "default"),
        {
            icon: LuBadgeCheck,
            title: "Avaliações Concluídas",
            value: value(stats?.completedEvaluations),
            label: pluralize(stats?.completedEvaluations ?? 0, "concluída", "concluídas"),
            detail: "Total desde o início",
            buttonLabel: "Ver avaliações",
            onButtonClick: () => navigate(CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS),
            variant: "default",
        },
    ];

    return (
        <div className={styles.section}>
            <div className={styles.grid}>
                {items.map((card, index) => (
                    <OverviewStatCard key={index} {...card} />
                ))}
            </div>
        </div>
    );
};

export default StatsCardSection;
