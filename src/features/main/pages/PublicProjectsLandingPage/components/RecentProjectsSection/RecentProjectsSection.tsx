import React from "react";
import MidSection from "@/shared/components/composition/section/MidSection";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import PublicProjectCard from "@/shared/components/display/card/project/PublicProjectCard";
import { PUBLIC_PROJECTS_RECENT_MOCK } from "@/shared/mocks/publicProjectsMockData";
import {
  allProjectsPath,
  projectViewPath,
} from "@/shared/constants/paths/main/publicProjectPaths";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { LuChevronRight } from "react-icons/lu";

const RecentProjectsSection: React.FC = () => {
  const { isMobileLargeDown } = useResponsive();

  return (
    <MidSection
      title="Projetos Recentes"
      variant="default"
      rightContent={
        <ButtonLink
          to={allProjectsPath()}
          variant="outline"
          scheme={"neutral"}
          radius="rounded"
          rightIcon={LuChevronRight}
        >
          Ver todos
        </ButtonLink>
      }
    >
      <BaseGrid
        items={PUBLIC_PROJECTS_RECENT_MOCK}
        renderCard={(project, index) => (
          <PublicProjectCard
            key={project.id ?? index}
            project={project}
            to={projectViewPath(project.name, project.id)}
          />
        )}
        minCardWidth={isMobileLargeDown ? 160 : 220}
        gap={12}
        maxColumns={4}
        isEmpty={PUBLIC_PROJECTS_RECENT_MOCK.length === 0}
      />
    </MidSection>
  );
};

export default RecentProjectsSection;
