import React from "react";
import styles from "./EventResourceGridSection.module.scss";
import DefaultStatCard from "@/shared/components/display/card/stat/DefaultStatCard";
import { EventResourceGridSectionProps } from "./types";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { RiFolderOpenFill } from "react-icons/ri";
import { FaFileLines, FaBookBookmark, FaStar } from "react-icons/fa6";

const mockResourceStats = {
  projects: {
    totalCount: 24,
    completedCount: 10,
    trend: "+3 esta semana",
  },
  forms: {
    totalCount: 156,
    completedCount: 48,
    trend: "+12 hoje",
  },
  disciplines: {
    totalCount: 8,
    trend: "Sem alterações",
  },
  evaluations: {
    totalCount: 5,
    completedCount: 1,
    trend: "+1 este mês",
  },
};

const EventResourceGridSection: React.FC<EventResourceGridSectionProps> = ({
  eventSlug,
}) => {
  const { navigateToEventEditSub } = useEventNavigation();
  const handleViewMore = () => {
    navigateToEventEditSub(eventSlug, "RESOURCES");
  };
  return (
    <div className={styles.gridContainer}>
      <DefaultStatCard
        title="Projetos"
        totalCount={mockResourceStats.projects.totalCount}
        completedCount={mockResourceStats.projects.completedCount}
        trend={mockResourceStats.projects.trend}
        icon={RiFolderOpenFill}
        variant="red"
        onViewMore={() => handleViewMore()}
      />

      <DefaultStatCard
        title="Formulários"
        totalCount={mockResourceStats.forms.totalCount}
        completedCount={mockResourceStats.forms.completedCount}
        trend={mockResourceStats.forms.trend}
        icon={FaFileLines}
        variant="blue"
        onViewMore={() => handleViewMore()}
      />

      <DefaultStatCard
        title="Disciplinas"
        totalCount={mockResourceStats.disciplines.totalCount}
        trend={mockResourceStats.disciplines.trend}
        icon={FaBookBookmark}
        variant="wine"
        onViewMore={() => handleViewMore()}
      />

      <DefaultStatCard
        title="Avaliações"
        totalCount={mockResourceStats.evaluations.totalCount}
        completedCount={mockResourceStats.evaluations.completedCount}
        trend={mockResourceStats.evaluations.trend}
        icon={FaStar}
        variant="orange"
        onViewMore={() => handleViewMore()}
      />
    </div>
  );
};

export default EventResourceGridSection;
