import React from "react";
import MidSection from "@/shared/components/composition/section/MidSection";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import PublicProjectCard from "@/features/projects/components/_cards/PublicProjectCard";
import SkeletonPublicProjectCard from "@/shared/components/feedback/skeleton/card/SkeletonPublicProjectCard";
import PublicRequestErrorState from "@/features/main/components/PublicRequestErrorState";
import { usePublicProjectsList } from "@/features/projects/services/public";
import {
  allProjectsPath,
  projectViewPath,
} from "@/features/main/constants/publicProjectPaths";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import images from "@/shared/utils/ui/images/images";
import { LuChevronRight } from "react-icons/lu";

const RECENT_LIMIT = 8;

const RecentProjectsSection: React.FC = () => {
  const { isMobileLargeDown } = useResponsive();
  const { data, isPending, isFetching, isError, error, refetch } = usePublicProjectsList({
    limit: RECENT_LIMIT,
    sort: "dateDesc",
  });
  const projects = data?.data ?? [];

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
      {isError && projects.length === 0 && !isPending ? (
        <PublicRequestErrorState
          error={error}
          subject="os projetos"
          onRetry={() => void refetch()}
          isRetrying={isFetching}
          size="small"
        />
      ) : (
        <BaseGrid
          items={projects}
          renderCard={(project, index) => (
            <PublicProjectCard
              key={project.id ?? index}
              project={project}
              to={projectViewPath(project.slug)}
              index={index}
            />
          )}
          initialLoading={isPending}
          skeletonCard={<SkeletonPublicProjectCard />}
          paginatedSkeletonCount={RECENT_LIMIT}
          minCardWidth={isMobileLargeDown ? 160 : 220}
          gap={12}
          maxColumns={4}
          isEmpty={projects.length === 0}
          emptyComponent={
            <EmptyStateFallback
              title="Nenhum projeto publicado ainda"
              description="Os projetos aparecem aqui assim que os eventos os publicarem."
              illustrationSrc={images.state_images.illustrations.small_calendar_empty}
              illustrationAlt="Nenhum projeto publicado"
              size="small"
              showCircularBackground
              centered
            />
          }
        />
      )}
    </MidSection>
  );
};

export default RecentProjectsSection;
