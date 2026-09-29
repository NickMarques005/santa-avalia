import React from "react";
import classNames from "classnames";
import styles from "./WeeklyHighlightsCard.module.scss";
import {
  LuStar,
  LuUsers,
  LuClock4,
  LuPlus,
  LuChevronRight,
} from "react-icons/lu";
import images from "@/shared/utils/ui/images/images";
import Button from "@/shared/components/controls/toggle/button/Button";
import HighlightStatRow from "../HighlightStatRow";

interface WeeklyHighlightsCardProps {
  newTasksCount: number;
  upcomingDueCount: number;
  onStatClick?: () => void;
  onCreateTask?: () => void;
  className?: string;
}

const WeeklyHighlightsCard: React.FC<WeeklyHighlightsCardProps> = ({
  newTasksCount,
  upcomingDueCount,
  onStatClick,
  onCreateTask,
  className,
}) => {
  const illustrationSrc =
    images.task_images.illustrations.weekly_highlights_clipboard_illustration;

  return (
    <section className={classNames(styles.card, className)}>
      {illustrationSrc && (
        <div className={styles.artworkArea}>
          <img
            className={styles.illustration}
            src={illustrationSrc}
            alt=""
          />
        </div>
      )}

      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <h3 className={styles.title}>
            <span className={styles.titleWrapper}>
              <span className={styles.iconWrapper}>
                <LuStar size={18} />
              </span>
              <span className={styles.titleText}>Destaques da semana</span>
            </span>
          </h3>
        </div>
      </header>

      <div className={styles.statsList}>
        <HighlightStatRow
          icon={LuUsers}
          value={newTasksCount}
          label="Novas tarefas"
          sublabel="Criadas esta semana"
          onClick={onStatClick}
        />
        <HighlightStatRow
          icon={LuClock4}
          value={upcomingDueCount}
          label="Prazos próximos"
          sublabel="Nos próximos 7 dias"
          onClick={onStatClick}
        />
      </div>

      <Button
        scheme="white"
        variant="filled"
        radius="pill"
        size="md"
        leftIcon={LuPlus}
        rightIcon={LuChevronRight}
        onClick={onCreateTask}
        className={styles.createButton}
      >
        Criar Nova Tarefa
      </Button>
    </section>
  );
};

export default WeeklyHighlightsCard;
