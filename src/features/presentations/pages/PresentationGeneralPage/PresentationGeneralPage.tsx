import React from "react";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { usePresentationOutlet } from "@/features/presentations/components/PresentationStructure/presentationOutlet";
import PresentationProjectFloatingPanel from "@/features/presentations/components/PresentationProjectFloatingPanel/PresentationProjectFloatingPanel";
import LinkPresentationFormFloatingPanel from "@/features/presentations/components/LinkPresentationFormFloatingPanel/LinkPresentationFormFloatingPanel";
import PresentationGeneralStats from "./components/PresentationGeneralStats";
import PresentationGeneralSetupSection from "./components/PresentationGeneralSetupSection";
import PresentationGeneralParticipantsPanel from "./components/PresentationGeneralParticipantsPanel";
import PresentationGeneralDetailsPanel from "./components/PresentationGeneralDetailsPanel";
import PresentationTurnPanel from "./components/PresentationTurnPanel";
import PresentationResultsSection from "./components/PresentationResultsSection";
import PresentationMyEvaluationsSection from "./components/PresentationMyEvaluationsSection";
import PresentationOpenFormsSection from "./components/PresentationOpenFormsSection";
import { useUser } from "@/app/contexts/global/user/UserContext";
import PresentationProjectProgressSection from "./components/PresentationProjectProgressSection";
import { usePresentationOverview } from "./hooks/usePresentationOverview";
import { usePresentationGeneralActions } from "./hooks/usePresentationGeneralActions";
import { usePresentationGeneralInitialLoading } from "./hooks/usePresentationGeneralInitialLoading";
import PageSkeleton from "@/shared/components/feedback/skeleton/page/PageSkeleton";
import styles from "./PresentationGeneralPage.module.scss";

// Visão geral: números, preparo (rascunho) ou andamento (iniciada) + resultado, participantes e detalhes ao lado.
const PresentationGeneralPage: React.FC = () => {
  const { presentation, projects, isLoadingProjects, canManage, isDraft, openEditInfo } = usePresentationOutlet();
  const { user } = useUser();
  // Pegar formulário aberto: só quem participa (o servidor também barra).
  const isParticipant =
    presentation.creatorId === user?.id || !!presentation.participants?.some((p) => p.user.id === user?.id);
  const canEditStructure = canManage && isDraft;
  const canEdit = canManage && presentation.status !== "finished";
  const isSequentialLive = presentation.status === "in_progress" && presentation.settings?.evaluation?.mode === "sequential";

  const { isLaptopDown, isTabletLargeDown } = useResponsive();
  // Lado a lado no laptop+; abaixo disso a lateral desce e divide em 2 colunas até o tablet.
  const outerColumns = isLaptopDown ? "1fr" : "1fr 400px";
  const sidebarColumns = isTabletLargeDown ? "1fr" : isLaptopDown ? "1fr 1fr" : "1fr";

  const overview = usePresentationOverview(presentation, projects);
  const actions = usePresentationGeneralActions({
    presentationId: presentation.id,
    projectsWithoutForm: overview.projectsWithoutForm,
    openEditInfo,
  });
  const isInitialLoading = usePresentationGeneralInitialLoading({ presentation, canManage, isParticipant, isLoadingProjects });

  // Skeleton básico no formato da aba (números, coluna principal e lateral) até as seções terem os dados.
  if (isInitialLoading) {
    return (
      <div className={styles.page} aria-busy="true">
        <PageSkeleton stats={4} content="none" />
        <SectionGrid columns={outerColumns} gap="md">
          <SectionGridItem>
            <div className={styles.mainColumn}>
              <PageSkeleton sections={isDraft ? [360] : [72, 340, 420]} content="none" />
            </div>
          </SectionGridItem>
          <SectionGridItem>
            <div className={styles.mainColumn}>
              <PageSkeleton sections={[320, 220, 260]} content="none" />
            </div>
          </SectionGridItem>
        </SectionGrid>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <PresentationGeneralStats
        presentation={presentation}
        projects={projects}
        overview={overview}
        canEdit={canEdit}
        canEditStructure={canEditStructure}
        onAddProject={actions.openProjectPanel}
        onLinkForms={actions.openLinkForms}
        onManageParticipants={actions.goToResources}
        onEditPeriod={openEditInfo}
      />

      <SectionGrid columns={outerColumns} gap="md">
        <SectionGridItem>
          <div className={styles.mainColumn}>
            {isDraft ? (
              <PresentationGeneralSetupSection
                steps={overview.steps}
                doneCount={overview.doneStepCount}
                canManage={canManage}
                hasProjects={projects.length > 0}
                onRunStep={actions.runStep}
              />
            ) : (
              <>
                <InfoMessage
                  dismissible={false}
                  variant="default"
                  title={presentation.status === "in_progress" ? "Apresentação em andamento" : "Apresentação encerrada"}
                  description="Projetos e formulários ficam travados depois de iniciar, para não mudar o que já está sendo avaliado."
                />
                {isSequentialLive && <PresentationTurnPanel presentation={presentation} projects={projects} canManage={canManage} />}
                <PresentationMyEvaluationsSection presentation={presentation} projects={projects} />
                {presentation.status === "in_progress" && isParticipant && (
                  <PresentationOpenFormsSection presentation={presentation} projects={projects} />
                )}
                {canManage && <PresentationProjectProgressSection presentation={presentation} projects={projects} />}
              </>
            )}
          </div>
        </SectionGridItem>

        <SectionGridItem>
          <SectionSidebar gap="md" sticky={false}>
            <SectionGrid columns={sidebarColumns} gap="md" fullHeight={false}>
              {/* O participante só vê o resultado depois de encerrada — sem ele, nada de célula vazia na grade. */}
              {!isDraft && (canManage || presentation.status === "finished") && (
                <SectionGridItem>
                  <PresentationResultsSection presentation={presentation} canManage={canManage} />
                </SectionGridItem>
              )}
              <SectionGridItem>
                <PresentationGeneralParticipantsPanel
                  participants={overview.participants}
                  creatorId={presentation.creatorId}
                  onManage={canEdit ? actions.goToResources : undefined}
                />
              </SectionGridItem>
              <SectionGridItem>
                <PresentationGeneralDetailsPanel presentation={presentation} />
              </SectionGridItem>
            </SectionGrid>
          </SectionSidebar>
        </SectionGridItem>
      </SectionGrid>

      <PresentationProjectFloatingPanel
        presentationId={presentation.id}
        isOpen={actions.isProjectPanelOpen}
        project={null}
        disciplines={presentation.disciplines ?? []}
        onClose={actions.closeProjectPanel}
      />
      <LinkPresentationFormFloatingPanel
        presentationId={presentation.id}
        projects={projects}
        scope={actions.linkScope}
        onClose={actions.closeLinkForms}
      />
    </div>
  );
};

export default PresentationGeneralPage;
