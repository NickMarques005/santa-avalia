import React, { useRef } from "react";
import clsx from "clsx";
import { LuLock, LuMedal, LuTrophy } from "react-icons/lu";
import InfoPopover from "@/shared/components/overlay/popover/InfoPopover";
import { useHoverPopover } from "@/shared/hooks/ui/popover/useHoverPopover";
import images from "@/shared/utils/ui/images/images";
import ProjectCoverAvatar from "../ProjectCoverAvatar";
import styles from "./ProjectPodium.module.scss";

export interface ProjectPodiumItem {
  projectId: string;
  projectName: string;
  projectImage: string | null;
  /** 1–3; empatados repetem a posição. */
  rank: number;
  tied: boolean;
  score: number;
}

interface ProjectPodiumProps {
  items: ProjectPodiumItem[];
  /** Resultado oculto: degraus cinza e cadeado no 1º. */
  locked?: boolean;
  /** Rótulo da nota no balão do projeto. */
  scoreLabel?: string;
  className?: string;
}

export const formatPodiumScore = (value: number) => value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

// Ordem visual do pódio: 2º, 1º, 3º.
const PODIUM_SLOTS = [2, 1, 3] as const;
const MEDALS: Record<(typeof PODIUM_SLOTS)[number], string> = {
  1: images.event_images.illustrations.event_medal_gold_illustration,
  2: images.event_images.illustrations.event_medal_silver_illustration,
  3: images.event_images.illustrations.event_medal_copper_illustration,
};

// Avatar do projeto no pódio: hover (com ponte pro balão) ou clique abre o resumo.
const PodiumEntry: React.FC<{ entry: ProjectPodiumItem; scoreLabel: string }> = ({ entry, scoreLabel }) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { isOpen, close, triggerHandlers, contentHandlers } = useHoverPopover();
  const place = entry.tied ? `${entry.rank}º lugar (empate)` : `${entry.rank}º lugar`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.avatarButton}
        aria-label={`${entry.projectName}, ${place}`}
        aria-expanded={isOpen}
        {...triggerHandlers}
      >
        <ProjectCoverAvatar image={entry.projectImage} size="sm" className={styles.avatar} />
      </button>
      <InfoPopover
        isOpen={isOpen}
        onClose={close}
        triggerRef={triggerRef}
        icon={entry.rank === 1 ? LuTrophy : LuMedal}
        scheme={entry.rank === 1 ? "warning" : "neutral"}
        title={entry.projectName}
        description={
          <>
            {place} · {scoreLabel} <strong>{formatPodiumScore(entry.score)}</strong>
          </>
        }
        placement="top"
        onMouseEnter={contentHandlers.onMouseEnter}
        onMouseLeave={contentHandlers.onMouseLeave}
      />
    </>
  );
};

// Pódio 2º/1º/3º com medalhas e avatares dos projetos (pós-evento e resultado da apresentação). A largura dos
// degraus usa `cqi`: quem usa define o container; ajustes finos por variáveis (--podium-step-width etc.).
const ProjectPodium: React.FC<ProjectPodiumProps> = ({ items, locked = false, scoreLabel = "Nota", className }) => (
  <div className={clsx(styles.podium, locked && styles.podiumLocked, className)} aria-hidden={locked}>
    <div className={styles.stage}>
      {PODIUM_SLOTS.map((slot) => {
        const entries = items.filter((item) => item.rank === slot);
        // Ninguém nessa posição (menos de 3 com nota, ou empate que pula a posição): degrau cinza com lugar vazio,
        // em vez de um degrau colorido sem dono.
        const vacant = !locked && entries.length === 0;
        return (
          <div key={slot} className={clsx(styles.step, styles[`step${slot}`], vacant && styles.stepVacant)}>
            {vacant && (
              <div className={styles.stepInfo} title={`Sem projeto em ${slot}º lugar`}>
                <span className={styles.vacantSeat} />
                <strong className={styles.stepScore}>—</strong>
              </div>
            )}
            {!locked && entries.length > 0 && (
              <div className={styles.stepInfo}>
                <div className={styles.avatars}>
                  {entries.map((entry) => (
                    <PodiumEntry key={entry.projectId} entry={entry} scoreLabel={scoreLabel} />
                  ))}
                </div>
                <strong className={styles.stepScore}>{formatPodiumScore(entries[0].score)}</strong>
              </div>
            )}
            <div className={styles.block}>
              {locked && slot === 1 ? (
                <span className={styles.lock}>
                  <LuLock size={13} />
                </span>
              ) : (
                <img className={styles.medal} src={MEDALS[slot]} alt="" aria-hidden="true" decoding="async" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default ProjectPodium;
