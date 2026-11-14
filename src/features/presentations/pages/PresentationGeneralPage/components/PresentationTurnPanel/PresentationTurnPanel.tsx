import React from "react";
import { LuCircleCheck, LuHourglass, LuMic, LuPlay, LuSquare } from "react-icons/lu";
import { TbFolderPlus } from "react-icons/tb";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { usePresentationTurn, type PresentationTurnAction } from "@/features/presentations/services/presentation.api";
import type { Presentation, PresentationProject } from "@/features/presentations/types/presentation.types";
import styles from "./PresentationTurnPanel.module.scss";

interface PresentationTurnPanelProps {
  presentation: Presentation;
  projects: PresentationProject[];
  canManage: boolean;
}

type TurnState = "current" | "presented" | "waiting";

const STATE_BADGE = {
  current: { label: "Na vez", variant: "info", icon: LuMic },
  presented: { label: "Já apresentou", variant: "success", icon: LuCircleCheck },
  waiting: { label: "Aguardando", variant: "neutral", icon: LuHourglass },
} as const;

/**
 * Modo "um projeto por vez" em andamento: quem gerencia libera o projeto que está se apresentando (os anteriores
 * continuam abertos para quem não terminou); os participantes veem qual é a vez e o que ainda vem.
 */
const PresentationTurnPanel: React.FC<PresentationTurnPanelProps> = ({ presentation, projects, canManage }) => {
  const turn = usePresentationTurn();
  const { error } = useRequestToast();
  const presented = new Set(presentation.presentedProjectIds ?? []);
  const currentId = presentation.currentProjectId ?? null;
  const current = projects.find((project) => project.id === currentId) ?? null;

  const stateOf = (project: PresentationProject): TurnState =>
    project.id === currentId ? "current" : presented.has(project.id) ? "presented" : "waiting";

  const run = async (action: PresentationTurnAction) => {
    try {
      await turn.mutateAsync({ presentationId: presentation.id, ...action });
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : "Não foi possível atualizar a vez.");
    }
  };

  return (
    <CustomWrapper fullHeight={false}>
      <ContentSection
        title="Condução"
        description={
          canManage
            ? "Libere o projeto que vai se apresentar. Os que já se apresentaram continuam abertos para quem ainda não terminou."
            : "A avaliação de cada projeto abre quando chega a vez dele."
        }
        headerSmallContent={
          canManage && current ? (
            <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuSquare} loading={turn.isPending} onClick={() => run({ action: "end" })}>
              Encerrar vez
            </Button>
          ) : undefined
        }
      >
        <div className={styles.now}>
          <span className={styles.nowLabel}>Agora</span>
          <span className={styles.nowName}>{current?.name ?? "Nenhum projeto na vez"}</span>
        </div>

        <ul className={styles.list}>
          {projects.map((project) => {
            const state = stateOf(project);
            const badge = STATE_BADGE[state];
            return (
              <li key={project.id} className={styles.row} data-state={state}>
                <span className={styles.thumb}>
                  {project.image?.url ? <img src={project.image.url} alt="" /> : <TbFolderPlus />}
                </span>
                <span className={styles.name}>{project.name}</span>
                <EventResourceStatusBadge label={badge.label} icon={badge.icon} variant={badge.variant} />
                {canManage && state !== "current" && (
                  <Button
                    size="sm"
                    variant={state === "waiting" ? "filled" : "ghost"}
                    scheme={state === "waiting" ? "primary" : "neutral"}
                    leftIcon={LuPlay}
                    disabled={turn.isPending}
                    onClick={() => run({ action: "release", projectId: project.id })}
                  >
                    {state === "waiting" ? "Liberar" : "Voltar a vez"}
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
      </ContentSection>
    </CustomWrapper>
  );
};

export default PresentationTurnPanel;
