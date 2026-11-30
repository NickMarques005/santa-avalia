import React, { useState } from "react";
import clsx from "clsx";
import { FaRegFolderOpen } from "react-icons/fa6";
import { LuClipboardCheck, LuDoorOpen, LuEye, LuSettings2, LuUserX } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import NeuroNoiseShader from "@/shared/components/primitives/background/NeuroNoiseShader";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar/GenericProgressBar";
import HoverRevealWrapper from "@/shared/components/composition/wrapper/HoverRevealWrapper";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { LIVE_PROJECT_STATE_CONFIG } from "@/features/events/constants/liveProjectControls.options";
import { LIVE_PROJECT_COVER_CAUSTICS } from "@/features/events/constants/liveProjectCover.constants";
import LiveProjectAssignedBadge from "./components/LiveProjectAssignedBadge/LiveProjectAssignedBadge";
import LiveProjectDisciplineBadges from "./components/LiveProjectDisciplineBadges/LiveProjectDisciplineBadges";
import type { LiveEventProjectCardProps, LiveProjectCardAction } from "./types";
import styles from "./LiveEventProjectCard.module.scss";

const LiveEventProjectCard: React.FC<LiveEventProjectCardProps> = ({
  project,
  onClick,
  onAction,
  canManage = false,
  canManageEvaluations = false,
  className,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  // null = quem consulta não gerencia nem avalia o projeto: o andamento não é exibido.
  const stateConfig = project.evaluationState
    ? LIVE_PROJECT_STATE_CONFIG[project.evaluationState]
    : null;
  const stateColor = stateConfig?.color ?? "#9ca3af";
  // Aberto e ninguém pegou: não há avaliação nenhuma ainda, então não há o que medir numa barra.
  const isOpenAwaiting = project.evaluationState === "open";
  const hasEvaluations = project.totalEvaluations > 0;
  const progress = hasEvaluations
    ? (project.completedEvaluations / project.totalEvaluations) * 100
    : 0;

  const avatarMembers = project.groupMembers.map((member) => ({
    id: member.id,
    name: member.name,
    avatar: member.avatar ?? undefined,
  }));

  const actions: ActionDropdownOption<LiveProjectCardAction>[] = [
    { label: "Ver detalhes", value: "open", icon: LuEye },
    ...(project.evaluationState !== null
      ? [{ label: "Ver avaliações", value: "evaluations" as const, icon: LuClipboardCheck }]
      : []),
    ...(canManage ? [{ label: "Gerenciar projeto", value: "manage" as const, icon: LuSettings2 }] : []),
    ...(canManageEvaluations && project.canMarkNoShow
      ? [{ label: "Marcar grupo como não compareceu", value: "noShow" as const, icon: LuUserX, variant: "danger" as const }]
      : []),
  ];

  const cover = (
    <div
      className={clsx(
        styles.cover,
        !project.avatarUrl && styles.coverFallback,
      )}
    >
      {project.avatarUrl ? (
        <img src={project.avatarUrl} alt={project.name} loading="lazy" />
      ) : (
        <>
          <NeuroNoiseShader {...LIVE_PROJECT_COVER_CAUSTICS} />
          <FaRegFolderOpen size={32} aria-hidden className={styles.coverIcon} />
        </>
      )}

      {project.isAssignedToMe && (
        <LiveProjectAssignedBadge className={styles.assignedBadge} />
      )}
    </div>
  );

  return (
    <div
      className={clsx(styles.card, className)}
      style={{ "--state-color": stateColor } as React.CSSProperties}
      data-hover-reveal-root
      role="button"
      tabIndex={0}
      onClick={() => onClick?.(project)}
      onKeyDown={(e) => {
        // Enter no gatilho do menu não pode abrir o projeto
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.(project);
        }
      }}
    >
      {onAction ? (
        <HoverRevealWrapper
          className={styles.coverWrap}
          visible={menuOpen}
          reveal={
            <ActionDropdown
              iconOnly
              buttonVariant="filled"
              buttonScheme="white"
              buttonSize="sm"
              iconSize={18}
              showChevron={false}
              actions={actions}
              onSelect={(action) => onAction(action, project)}
              onOpenChange={setMenuOpen}
              dropdownMaxWidth={260}
              ariaLabel={`Ações de ${project.name}`}
            />
          }
        >
          {cover}
        </HoverRevealWrapper>
      ) : (
        cover
      )}

      <div className={styles.body}>
        <h3 className={styles.title} title={project.name}>
          {project.name}
        </h3>

        <div className={styles.teamDisciplinesRow}>
          {avatarMembers.length > 0 && (
            <div className={styles.team}>
              <AvatarGroup
                members={avatarMembers}
                scheme="light"
                maxVisible={3}
                size={26}
                hasLabel={false}
              />
            </div>
          )}

          <LiveProjectDisciplineBadges
            disciplines={project.disciplines}
            projectName={project.name}
          />
        </div>

        {stateConfig ? (
          <>
            {isOpenAwaiting ? (
              <div className={styles.progress}>
                <span className={styles.openNote}>
                  <LuDoorOpen size={15} aria-hidden />
                  Avaliação aberta
                </span>
                <span className={styles.progressCaption}>
                  qualquer avaliador do evento pode começar
                </span>
              </div>
            ) : (
              <div className={styles.progress}>
                <div className={styles.progressRow}>
                  <GenericProgressBar
                    progress={progress}
                    height={6}
                    color={stateColor}
                    className={styles.progressBar}
                  />
                  <span className={styles.progressCount}>
                    {hasEvaluations
                      ? `${project.completedEvaluations}/${project.totalEvaluations}`
                      : "—"}
                  </span>
                </div>
                <span className={styles.progressCaption}>
                  {hasEvaluations
                    ? "avaliações finalizadas"
                    : "nenhum avaliador designado"}
                </span>
              </div>
            )}

            <span className={styles.state}>{stateConfig.label}</span>
          </>
        ) : (
          <span className={styles.progressCaption}>Você não avalia este projeto</span>
        )}
      </div>
    </div>
  );
};

export default LiveEventProjectCard;
