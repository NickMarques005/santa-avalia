import React from "react";
import styles from "./EventResourceGridSection.module.scss";
import DefaultStatCard from "@/shared/components/display/stats/DefaultStatCard";
import { EventResourceGridSectionProps } from "./types";
import { DefaultStatVariant } from "@/shared/components/display/stats/DefaultStatCard/types";
import { IconType } from "react-icons";
import { RiFolderOpenFill } from "react-icons/ri";
import {
  FaFileLines,
  FaBookBookmark,
  FaStar,
  FaListCheck,
} from "react-icons/fa6";
import { HiUserGroup } from "react-icons/hi2";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import { getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import CompactDefaultStatCard from "@/shared/components/display/stats/CompactDefaultStatCard";

interface StatCardConfig {
  title: string;
  totalCount: number;
  completedLabel: string;
  trend: string;
  icon: IconType;
  variant: DefaultStatVariant;
  buildTo: (id: string) => string;
}

// TODO: substituir por dados reais via React Query quando backend estiver pronto
const CARD_CONFIGS: StatCardConfig[] = [
  {
    title: "Projetos",
    totalCount: 24,
    completedLabel: "10 ativos",
    trend: "+3 esta semana",
    icon: RiFolderOpenFill,
    variant: "red",
    buildTo: (id) => getCompleteResourcePath(id, "PROJECTS"),
  },
  {
    title: "Formulários",
    totalCount: 156,
    completedLabel: "48 respostas",
    trend: "+12 hoje",
    icon: FaFileLines,
    variant: "blue",
    buildTo: (id) =>
      CompleteCurrentEventEditPaths.RESOURCES.replace(":id", id),
  },
  {
    title: "Disciplinas",
    totalCount: 8,
    completedLabel: "8 publicadas",
    trend: "Sem alterações",
    icon: FaBookBookmark,
    variant: "wine",
    buildTo: (id) => getCompleteResourcePath(id, "DISCIPLINES"),
  },
  {
    title: "Avaliações",
    totalCount: 5,
    completedLabel: "1 pendente",
    trend: "+1 este mês",
    icon: FaStar,
    variant: "orange",
    buildTo: (id) => getCompleteResourcePath(id, "EVALUATIONS"),
  },
  {
    title: "Membros",
    totalCount: 32,
    completedLabel: "6 convidados",
    trend: "+2 esta semana",
    icon: HiUserGroup,
    variant: "teal",
    buildTo: (id) =>
      CompleteCurrentEventEditPaths.MEMBERS.replace(":id", id),
  },
  {
    title: "Tarefas",
    totalCount: 6,
    completedLabel: "2 pendentes",
    trend: "+2 hoje",
    icon: FaListCheck,
    variant: "purple",
    buildTo: (id) =>
      CompleteCurrentEventEditPaths.TASKS.replace(":id", id),
  },
];

const EventResourceGridSection: React.FC<EventResourceGridSectionProps> = ({
  eventId,
}) => {
  const { isMobileLargeDown } = useResponsive();

  if (isMobileLargeDown) {
    return (
      <div className={styles.mobileGrid}>
        {CARD_CONFIGS.map((card) => (
          <CompactDefaultStatCard
            key={card.title}
            title={card.title}
            totalCount={card.totalCount}
            completedLabel={card.completedLabel}
            trend={card.trend}
            icon={card.icon}
            variant={card.variant}
            to={card.buildTo(eventId)}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.gridWrapper}>
      <div className={styles.gridContainer}>
        {CARD_CONFIGS.map((card) => (
          <DefaultStatCard
            key={card.title}
            title={card.title}
            totalCount={card.totalCount}
            completedLabel={card.completedLabel}
            trend={card.trend}
            icon={card.icon}
            variant={card.variant}
            to={card.buildTo(eventId)}
          />
        ))}
      </div>
    </div>
  );
};

export default EventResourceGridSection;
