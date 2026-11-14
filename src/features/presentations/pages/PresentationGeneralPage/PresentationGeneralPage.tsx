import React from "react";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { usePresentationOutlet } from "@/features/presentations/components/PresentationStructure/presentationOutlet";
import PresentationProjectFloatingPanel from "@/features/presentations/components/PresentationProjectFloatingPanel/PresentationProjectFloatingPanel";
import LinkPresentationFormFloatingPanel from "@/features/presentations/components/LinkPresentationFormFloatingPanel/LinkPresentationFormFloatingPanel";
import PresentationGeneralStats from "./components/PresentationGeneralStats";
import PresentationGeneralSetupSection from "./components/PresentationGeneralSetupSection";
import PresentationGeneralParticipantsPanel from "./components/PresentationGeneralParticipantsPanel";
import PresentationGeneralDetailsPanel from "./components/PresentationGeneralDetailsPanel";
import PresentationTurnPanel from "./components/PresentationTurnPanel";
import PresentationTimersSection from "./components/PresentationTimersSection";
import PresentationResultsSection from "./components/PresentationResultsSection";
import PresentationEvaluationsSection from "./components/PresentationEvaluationsSection";
import { usePresentationOverview } from "./hooks/usePresentationOverview";
import { usePresentationGeneralActions } from "./hooks/usePresentationGeneralActions";
import styles from "./PresentationGeneralPage.module.scss";

// Visão geral: números, preparo (rascunho) ou andamento/resultado (iniciada) + participantes e detalhes ao lado.
const PresentationGeneralPage: React.FC = () => {
  const { presentation, projects, canManage, isDraft, openEditInfo } = usePresentationOutlet();
  const canEditStructure = canManage && isDraft;
  const canEdit = canManage && presentation.status !== "finished";
  const isSequentialLive = presentation.status === "in_progress" && presentation.settings?.evaluation?.mode === "sequential";

  const overview = usePresentationOverview(presentation, projects);
  const actions = usePresentationGeneralActions({
    presentationId: presentation.id,
    projects,
    projectsWithoutForm: overview.projectsWithoutForm,
    openEditInfo,
  });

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

      <div className={styles.layout}>
        <div className={styles.main}>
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
              <PresentationTimersSection presentation={presentation} projects={projects} canManage={canManage} />
              <PresentationResultsSection presentation={presentation} canManage={canManage} />
              <PresentationEvaluationsSection presentation={presentation} projects={projects} canManage={canManage} />
            </>
          )}
        </div>

        <aside className={styles.side}>
          <PresentationGeneralParticipantsPanel
            participants={overview.participants}
            creatorId={presentation.creatorId}
            onManage={canEdit ? actions.goToResources : undefined}
          />
          <PresentationGeneralDetailsPanel presentation={presentation} />
        </aside>
      </div>

      <PresentationProjectFloatingPanel
        presentationId={presentation.id}
        isOpen={actions.isProjectPanelOpen}
        project={null}
        disciplines={presentation.disciplines ?? []}
        onClose={actions.closeProjectPanel}
      />
      <LinkPresentationFormFloatingPanel
        presentationId={presentation.id}
        isOpen={!!actions.linkTargets}
        projects={actions.linkTargets ?? []}
        onClose={actions.closeLinkForms}
      />
    </div>
  );
};

export default PresentationGeneralPage;
