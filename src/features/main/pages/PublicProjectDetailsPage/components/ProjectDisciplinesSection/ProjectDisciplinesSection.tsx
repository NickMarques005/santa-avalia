import React, { useState } from "react";
import styles from "./ProjectDisciplinesSection.module.scss";
import { DisciplineItem } from "@/shared/types/features/discipline/discipline.types";
import { motion, AnimatePresence } from "framer-motion";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { MdSchool } from "react-icons/md";
interface ProjectDisciplinesSectionProps {
  disciplines: DisciplineItem[];
}
const ITEMS_PER_PAGE = 4;
const ProjectDisciplinesSection: React.FC<ProjectDisciplinesSectionProps> = ({
  disciplines,
}) => {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  if (!disciplines || disciplines.length === 0) return null;
  const totalPages = Math.ceil(disciplines.length / ITEMS_PER_PAGE);
  const start = page * ITEMS_PER_PAGE;
  const visibleDisciplines = disciplines.slice(start, start + ITEMS_PER_PAGE);
  const goTo = (nextPage: number, dir: number) => {
    setDirection(dir);
    setPage(nextPage);
  };
  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 40 : -40,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -40 : 40,
      opacity: 0,
    }),
  };
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.label}>Disciplinas</span>
        {totalPages > 1 && (
          <div className={styles.controls}>
            <button
              className={styles.navBtn}
              onClick={() => goTo(page - 1, -1)}
              disabled={page === 0}
              aria-label="Página anterior de disciplinas"
            >
              <LuChevronLeft size={14} color="currentColor" />
            </button>
            <span className={styles.pageIndicator}>
              {page + 1}/{totalPages}
            </span>
            <button
              className={styles.navBtn}
              onClick={() => goTo(page + 1, 1)}
              disabled={page === totalPages - 1}
              aria-label="Próxima página de disciplinas"
            >
              <LuChevronRight size={14} color="currentColor" />
            </button>
          </div>
        )}
      </div>

      <div className={styles.sliderViewport}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={page}
            className={styles.grid}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: 0.22,
              ease: "easeInOut",
            }}
          >
            {visibleDisciplines.map((disc) => (
              <div key={disc.id} className={styles.disciplineCard}>
                <div className={styles.cardImageWrapper}>
                  {disc.imageUrl ? (
                    <img
                      src={disc.imageUrl}
                      alt={disc.name}
                      className={styles.cardImage}
                    />
                  ) : (
                    <div className={styles.cardImageFallback}>
                      <MdSchool size={24} color="rgba(255,255,255,0.7)" />
                    </div>
                  )}
                  <div className={styles.cardImageOverlay} />
                </div>
                <div className={styles.cardContent}>
                  <span className={styles.discName}>{disc.name}</span>
                  {disc.description && (
                    <span className={styles.discDesc}>{disc.description}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Preenche espaços vazios para manter grid 2x2 */}
            {Array.from({
              length: ITEMS_PER_PAGE - visibleDisciplines.length,
            }).map((_, i) => (
              <div key={`empty-${i}`} className={styles.disciplineCardEmpty} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
export default ProjectDisciplinesSection;
