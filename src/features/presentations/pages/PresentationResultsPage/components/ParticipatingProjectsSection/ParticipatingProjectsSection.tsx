import React, { useState } from "react";
import { LuFolders } from "react-icons/lu";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ListPager from "@/shared/components/navigation/pagination/ListPager";
import images from "@/shared/utils/ui/images/images";
import PresentationProjectResultsList from "@/features/presentations/components/PresentationProjectResultsList";
import { useGetPresentationResults } from "@/features/presentations/services/presentation.api";
import styles from "../../PresentationResultsPage.module.scss";

const PAGE_SIZE = 10;

interface ParticipatingProjectsSectionProps {
  presentationId: string;
  canManage: boolean;
  live: boolean;
}

// Todos os projetos da apresentação com o detalhe (nota por formulário e avaliações, com nota ou só respondidas):
// em ordem alfabética, sem posição nem barra — a classificação fica só no Ranking. Paginada no servidor (10 por página).
const ParticipatingProjectsSection: React.FC<ParticipatingProjectsSectionProps> = ({ presentationId, canManage, live }) => {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, isPlaceholderData } = useGetPresentationResults(presentationId, {
    live,
    page,
    limit: PAGE_SIZE,
    scope: "projects",
  });
  const results = data?.data;
  const projects = results?.projects ?? [];

  return (
    <CustomWrapper variant="outlined">
      <ContentSection
        title="Projetos que participaram"
        description="Abra um projeto para ver a nota por formulário e as avaliações enviadas, com nota ou só respondidas."
        groupIcon={LuFolders}
        groupIconSize={20}
        headerSmallContent={data?.meta ? <span className={styles.countPill}>{data.meta.total} projetos</span> : undefined}
      >
        {isLoading ? (
          <BaseLoader />
        ) : isError || !results ? (
          <EmptyStateFallback
            size="small"
            title="Não foi possível carregar os projetos"
            description="Tente de novo em instantes."
            illustrationSrc={images.state_images.illustrations.small_dashboard_alert}
            illustrationAlt="Ilustração de falha ao carregar"
            showCircularBackground
            centered
            role="alert"
          />
        ) : projects.length === 0 ? (
          <EmptyStateFallback
            size="small"
            title="Nenhum projeto"
            description="Esta apresentação não tem projetos."
            illustrationSrc={images.state_images.illustrations.small_dashboard_alert}
            illustrationAlt="Ilustração de lista vazia"
            showCircularBackground
            centered
          />
        ) : (
          <>
            <PresentationProjectResultsList
              projects={projects}
              evaluations={results.evaluations ?? []}
              maxGrade={results.maxGrade}
              showEvaluations={canManage}
              showImage
              ranked={false}
              busy={isPlaceholderData}
            />
            <ListPager meta={data?.meta} page={page} onPageChange={setPage} disabled={isPlaceholderData} />
          </>
        )}
      </ContentSection>
    </CustomWrapper>
  );
};

export default ParticipatingProjectsSection;
