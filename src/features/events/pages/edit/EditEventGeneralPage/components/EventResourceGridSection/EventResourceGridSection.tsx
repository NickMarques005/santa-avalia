import React from "react";
import styles from "./EventResourceGridSection.module.scss";
import DefaultStatCard from "@/shared/components/display/card/stat/DefaultStatCard";
import { EventResourceGridSectionProps } from "./types";
import { DefaultStatVariant } from "@/shared/components/display/card/stat/DefaultStatCard/types";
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
import CompactDefaultStatCard from "@/shared/components/display/card/stat/CompactDefaultStatCard";

interface StatCardConfig {
  title: string;
  totalCount: number;
  completedLabel: string;
  trend: string;
  icon: IconType;
  variant: DefaultStatVariant;
  buildTo: (slug: string) => string;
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
    buildTo: (slug) => getCompleteResourcePath(slug, "PROJECTS"),
  },
  {
    title: "Formulários",
    totalCount: 156,
    completedLabel: "48 respostas",
    trend: "+12 hoje",
    icon: FaFileLines,
    variant: "blue",
    buildTo: (slug) =>
      CompleteCurrentEventEditPaths.RESOURCES.replace(":slug", slug),
  },
  {
    title: "Disciplinas",
    totalCount: 8,
    completedLabel: "8 publicadas",
    trend: "Sem alterações",
    icon: FaBookBookmark,
    variant: "wine",
    buildTo: (slug) => getCompleteResourcePath(slug, "DISCIPLINES"),
  },
  {
    title: "Avaliações",
    totalCount: 5,
    completedLabel: "1 pendente",
    trend: "+1 este mês",
    icon: FaStar,
    variant: "orange",
    buildTo: (slug) => getCompleteResourcePath(slug, "EVALUATIONS"),
  },
  {
    title: "Membros",
    totalCount: 32,
    completedLabel: "6 convidados",
    trend: "+2 esta semana",
    icon: HiUserGroup,
    variant: "teal",
    buildTo: (slug) =>
      CompleteCurrentEventEditPaths.MEMBERS.replace(":slug", slug),
  },
  {
    title: "Tarefas",
    totalCount: 6,
    completedLabel: "2 pendentes",
    trend: "+2 hoje",
    icon: FaListCheck,
    variant: "purple",
    buildTo: (slug) =>
      CompleteCurrentEventEditPaths.TASKS.replace(":slug", slug),
  },
];

const EventResourceGridSection: React.FC<EventResourceGridSectionProps> = ({
  eventSlug,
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
            to={card.buildTo(eventSlug)}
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
            to={card.buildTo(eventSlug)}
          />
        ))}
      </div>
    </div>
  );
};

export default EventResourceGridSection;
