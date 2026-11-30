import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LuChevronLeft, LuChevronRight, LuFolder, LuFolderOpen } from "react-icons/lu";
import type { CompactProjectViewItemData } from "@/shared/types/project/project.item.types";
import MemberAvatars from "@/features/events/subfeatures/view/pages/CurrentEventViewPage/components/ProjectsSection/components/MemberAvatars";
import { buildCurrentEventLivePath } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import styles from "./LiveEventProjectsSlider.module.scss";

interface LiveEventProjectsSliderProps {
  eventId: string;
  projects: CompactProjectViewItemData[];
  // contagem real — pode passar dos projetos carregados
  total: number;
}

const LiveEventProjectsSlider: React.FC<LiveEventProjectsSliderProps> = ({ eventId, projects, total }) => {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const extra = total - projects.length;

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 1);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateArrows();
    const observer = new ResizeObserver(updateArrows);
    observer.observe(track);
    return () => observer.disconnect();
  }, [updateArrows, projects.length, extra]);

  const scrollByPage = (direction: 1 | -1) =>
    trackRef.current?.scrollBy({ left: direction * trackRef.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div className={styles.slider}>
      <ul ref={trackRef} className={styles.track} onScroll={updateArrows}>
        {projects.map((project) => (
          <li key={project.id} className={styles.item}>
            <Link
              to={buildCurrentEventLivePath("PROJECT_DETAIL", eventId).replace(
                ":projectId",
                encodeURIComponent(project.id),
              )}
              className={`${styles.card} ${styles.cardLink}`}
              aria-label={`Ver projeto ${project.name}`}
            >
              <div className={styles.cardHeader}>
                {project.avatarUrl ? (
                  <img src={project.avatarUrl} alt="" className={styles.avatar} />
                ) : (
                  <span className={styles.avatarFallback}>
                    <LuFolder size={16} />
                  </span>
                )}
                <h4 className={styles.name} title={project.name}>
                  {project.name}
                </h4>
              </div>
              {project.description && <p className={styles.description}>{project.description}</p>}
              <MemberAvatars project={project} size={20} maxVisible={3} />
            </Link>
          </li>
        ))}

        {extra > 0 && (
          <li className={styles.item}>
            <Link to={buildCurrentEventLivePath("PROJECTS", eventId)} className={styles.moreCard}>
              <LuFolderOpen size={20} aria-hidden="true" />
              <span className={styles.moreTitle}>Ver mais projetos</span>
              <span className={styles.moreCount}>+{extra}</span>
            </Link>
          </li>
        )}
      </ul>

      {canPrev && (
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowPrev}`}
          onClick={() => scrollByPage(-1)}
          aria-label="Projetos anteriores"
        >
          <LuChevronLeft size={16} />
        </button>
      )}
      {canNext && (
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowNext}`}
          onClick={() => scrollByPage(1)}
          aria-label="Próximos projetos"
        >
          <LuChevronRight size={16} />
        </button>
      )}
    </div>
  );
};

export default LiveEventProjectsSlider;
