import React from "react";
import { FaRegFolderOpen } from "react-icons/fa6";
import { LuArrowRight, LuSettings2 } from "react-icons/lu";
import styles from "./LiveProjectDetailHeader.module.scss";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import LiveProjectAssignedBadge from "@/features/events/subfeatures/live/components/LiveEventProjectCard/components/LiveProjectAssignedBadge/LiveProjectAssignedBadge";
import { LIVE_PROJECT_STATE_CONFIG } from "@/features/events/constants/liveProjectControls.options";
import type { LiveEventProjectItem } from "@/features/events/types/event.live.project.types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { LIVE_PROJECT_COVER_CAUSTICS } from "@/features/events/constants/liveProjectCover.constants";

interface LiveProjectDetailHeaderProps {
  project: LiveEventProjectItem;
  onViewEvaluations: () => void;
  // Detalhe do projeto em Recursos (modo edição); só vem pra quem gerencia recursos.
  manageTo?: string;
}

const LiveProjectDetailHeader: React.FC<LiveProjectDetailHeaderProps> = ({ project, onViewEvaluations, manageTo }) => {
  const { isMobileLargeDown } = useResponsive();
  // null = quem consulta não gerencia nem avalia o projeto: sem andamento e sem atalho para avaliações.
  const stateConfig = project.evaluationState ? LIVE_PROJECT_STATE_CONFIG[project.evaluationState] : null;
  const stateColor = stateConfig?.color;
  // Aberto e ninguém pegou: ainda não há avaliação para contar.
  const isOpenAwaiting = project.evaluationState === "open";
  const hasEvaluations = project.totalEvaluations > 0 && !isOpenAwaiting;
  const progress = hasEvaluations ? (project.completedEvaluations / project.totalEvaluations) * 100 : 0;
  const avatarSize = isMobileLargeDown ? 160 : 220;
  const fallbackIconSize = isMobileLargeDown ? 28 : 36;

  return (
    <div className={styles.wrap}>
      <AvatarWrap
        src={project.avatarUrl}
        alt={project.name}
        icon={FaRegFolderOpen}
        shape="rounded"
        size={avatarSize}
        fallbackIconSize={fallbackIconSize}
        aspectRatio={14 / 9}
        scheme="lagoon"
        variant="filled"
        // mesmo fundo do card da lista (variável definida no .wrap)
        color="var(--live-project-cover-bg)"
        caustics={LIVE_PROJECT_COVER_CAUSTICS}
      />

      <div className={styles.info}>
        <h1 className={styles.title}>{project.name}</h1>

        <div className={styles.statusesRow}>
          {stateConfig && (
            <span className={styles.stateBadge} style={{ "--state-color": stateColor } as React.CSSProperties}>
              {stateConfig.label}
            </span>
          )}
          {project.isAssignedToMe && <LiveProjectAssignedBadge />}
          {project.groupMembers.length > 0 && (
            <AvatarGroup
              members={project.groupMembers.map((member) => ({
                id: member.id,
                name: member.name,
                avatar: member.avatar ?? undefined,
              }))}
              maxVisible={5}
              size={30}
              label={`${project.groupMembers.length} membro(s) do grupo`}
            />
          )}
        </div>

        {project.description && <p className={styles.description}>{project.description}</p>}

        {stateConfig ? (
          <>
            <div className={styles.progressBlock}>
              <div className={styles.progressRow}>
                <GenericProgressBar progress={progress} height={6} color={stateColor} className={styles.progressBar} />
                <span className={styles.progressCount}>
                  {hasEvaluations ? `${project.completedEvaluations}/${project.totalEvaluations}` : "—"}
                </span>
              </div>
              <span className={styles.progressCaption}>
                {hasEvaluations
                  ? "avaliações finalizadas no evento"
                  : isOpenAwaiting
                    ? "avaliação aberta: qualquer avaliador do evento pode começar"
                    : "nenhum avaliador designado"}
              </span>
            </div>

            <div className={styles.actionsRow}>
              <Button scheme="primary" variant="outline" onClick={onViewEvaluations} rightIcon={LuArrowRight}>
                Ver avaliações deste projeto
              </Button>
              {manageTo && (
                <ButtonLink to={manageTo} variant="outline" scheme="neutral" leftIcon={LuSettings2}>
                  Gerenciar projeto
                </ButtonLink>
              )}
            </div>
          </>
        ) : (
          <span className={styles.progressCaption}>
            Você não avalia este projeto — o andamento das avaliações fica com a organização do evento.
          </span>
        )}
      </div>
    </div>
  );
};

export default LiveProjectDetailHeader;
