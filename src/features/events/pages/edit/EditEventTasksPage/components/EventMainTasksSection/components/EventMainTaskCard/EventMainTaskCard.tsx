import clsx from "clsx";
import { motion } from "framer-motion";
import styles from "./EventMainTaskCard.module.scss";
import {
  EVENT_TASK_CARD_BACKGROUND,
  PHASE_CARD_BLURBS,
  PHASE_LABELS,
  PHASE_OBJECTIVES,
} from "@/features/events/constants/eventMainTasks.constants";
import {
  EventPhaseSummary,
  getPhaseTaskPanelHeight,
} from "@/features/events/helpers/eventMainTask.helpers";
import { RiLockFill } from "react-icons/ri";
import { PiCheckFatFill } from "react-icons/pi";
import { LuCircleHelp, LuListChecks } from "react-icons/lu";
import HoverInfoIconWrap from "@/shared/components/primitives/icon/HoverInfoIconWrap";

interface EventMainTaskCardProps {
  summary: EventPhaseSummary;
  index: number;
  tasksVisible: boolean;
}

const LAST_PHASE_INDEX = 3;

const cardBgStyle: React.CSSProperties | undefined = EVENT_TASK_CARD_BACKGROUND
  ? ({
      "--card-bg-image": `url(${EVENT_TASK_CARD_BACKGROUND})`,
    } as React.CSSProperties)
  : undefined;

const EventMainTaskCard = ({
  summary,
  index,
  tasksVisible,
}: EventMainTaskCardProps) => {
  const {
    phase,
    status,
    doneCount = 0,
    totalCount = 0,
    tasks = [],
  } = summary ?? ({} as EventPhaseSummary);

  const progressPct =
    totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

  const fullHeight = getPhaseTaskPanelHeight(totalCount);
  const panelHeight = tasksVisible ? fullHeight : 0;

  const revealDelay = tasksVisible
    ? index * 0.07
    : (LAST_PHASE_INDEX - index) * 0.05;
  const panelDuration = tasksVisible ? 0.4 : 0.3;
  const panelEase = tasksVisible
    ? "cubic-bezier(0.22, 1, 0.36, 1)"
    : "cubic-bezier(0.4, 0, 1, 1)";

  const revealStyle = {
    "--reveal-delay": `${revealDelay}s`,
    "--panel-duration": `${panelDuration}s`,
    "--panel-ease": panelEase,
    "--panel-height": `${panelHeight}px`,
    "--panel-opacity": tasksVisible ? 1 : 0,
  } as React.CSSProperties;

  return (
    <motion.div
      className={clsx(styles.card, styles[`status-${status}`])}
      style={{ ...cardBgStyle, ...revealStyle }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className={styles.gradientTint} aria-hidden="true" />

      <div className={styles.cardFace} aria-hidden="true">
        <div className={styles.facets} />
        <div className={styles.cardFaceAccent} />
      </div>

      <div className={styles.contentPadding}>
        <div className={styles.header}>
          <span className={styles.phaseNumber}>Fase {phase}</span>
          <HoverInfoIconWrap
            icon={LuCircleHelp}
            scheme="glass-white"
            popoverScheme="danger"
            size="sm"
            placement="bottom"
            maxWidth={300}
            title={`Fase ${phase} — ${PHASE_LABELS[phase]}`}
            description={PHASE_OBJECTIVES[phase]}
            ariaLabel={`Sobre a fase ${PHASE_LABELS[phase]}`}
          />
        </div>

        <div className={styles.body}>
          <h3 className={styles.phaseTitle}>{PHASE_LABELS[phase]}</h3>
          <p className={styles.blurb}>{PHASE_CARD_BLURBS[phase]}</p>
        </div>

        <div className={styles.footer}>
          <div className={styles.progressBlock}>
            <span className={styles.progressText}>
              {doneCount} / {totalCount} concluídas
            </span>
            {status === "current" && (
              <span className={styles.currentTag}>
                <span className={styles.currentDot} />
                Fase atual
              </span>
            )}
            <div className={styles.progressTrack}>
              <div
                className={styles.progressFill}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {status === "completed" && (
            <span className={styles.badgeCompleted} aria-label="Fase concluída">
              <PiCheckFatFill size={18} />
            </span>
          )}
        </div>
      </div>

      {status === "locked" && (
        <div className={styles.lockOverlay} aria-hidden="true" />
      )}

      {status === "locked" && (
        <motion.div
          className={styles.lockContainer}
          aria-label="Fase bloqueada"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.35,
            delay: index * 0.09 + 0.25,
            ease: "backOut",
          }}
        >
          <RiLockFill size={24} />
        </motion.div>
      )}

      <div className={styles.taskPanel}>
        <div className={styles.taskList}>
          {tasks.map((task) => (
            <div key={task.key} className={styles.taskRow}>
              <span
                className={clsx(
                  styles.taskCheck,
                  task.done && styles.taskCheckDone,
                )}
              >
                {task.done && <PiCheckFatFill size={10} />}
              </span>
              <span className={styles.taskLabel}>{task.label}</span>
              <HoverInfoIconWrap
                icon={LuListChecks}
                scheme="outline-white"
                popoverScheme="danger"
                size="xs"
                placement="top"
                title={task.label}
                description={task.description ?? task.label}
                ariaLabel={`O que é preciso para concluir "${task.label}"`}
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default EventMainTaskCard;
