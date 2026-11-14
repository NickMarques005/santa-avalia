import React from "react";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import { usePresentationOutlet } from "@/features/presentations/components/PresentationStructure/presentationOutlet";
import PresentationResourceRequirements from "./components/PresentationResourceRequirements";
import PresentationResourceProjectSection from "./components/PresentationResourceProjectSection";
import PresentationResourceDisciplineSection from "./components/PresentationResourceDisciplineSection";
import PresentationResourceMemberSection from "./components/PresentationResourceMemberSection";
import PresentationResourceExternalEvaluatorSection from "./components/PresentationResourceExternalEvaluatorSection";
import { RESOURCE_SECTION_IDS } from "./constants";
import styles from "./PresentationResourcesPage.module.scss";

// O que a apresentação usa: resumo de requisitos no topo e, a partir do laptop, duas colunas —
// Projetos + Disciplinas | Membros + Avaliadores externos.
const PresentationResourcesPage: React.FC = () => {
  const { presentation, projects, isLoadingProjects, canManage, isDraft } = usePresentationOutlet();
  const isFinished = presentation.status === "finished";
  const canEdit = canManage && !isFinished;
  const canEditStructure = canManage && isDraft;

  return (
    <div className={styles.page}>
      <PresentationResourceRequirements presentation={presentation} projects={projects} canManage={canManage} />

      <SectionGrid gap="md" fullHeight={false} className={styles.grid}>
        <SectionGridItem>
          <div className={styles.column}>
            <PresentationResourceProjectSection
              presentationId={presentation.id}
              projects={projects}
              disciplines={presentation.disciplines ?? []}
              isLoading={isLoadingProjects}
              canEdit={canEdit}
              canEditStructure={canEditStructure}
              isDraft={isDraft}
              id={RESOURCE_SECTION_IDS.projects}
              className={styles.card}
            />
            <PresentationResourceDisciplineSection
              presentation={presentation}
              projects={projects}
              canEdit={canEdit}
              id={RESOURCE_SECTION_IDS.disciplines}
              className={styles.card}
            />
          </div>
        </SectionGridItem>

        <SectionGridItem>
          <div className={styles.column}>
            <PresentationResourceMemberSection
              presentation={presentation}
              canEdit={canEdit}
              isDraft={isDraft}
              id={RESOURCE_SECTION_IDS.members}
              className={styles.card}
            />
            {canManage && (
              <PresentationResourceExternalEvaluatorSection
                presentationId={presentation.id}
                locked={isFinished}
                id={RESOURCE_SECTION_IDS.externalEvaluators}
                className={styles.card}
              />
            )}
          </div>
        </SectionGridItem>
      </SectionGrid>
    </div>
  );
};

export default PresentationResourcesPage;
