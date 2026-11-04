import React, { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./ProjectDisciplinesSection.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import SectionCountChip from "../SectionCountChip";
import type { PublicDisciplineItem } from "@/features/events/types/event.public.types";
import { allProjectsByDisciplinePath } from "@/features/main/constants/publicProjectPaths";
import { LuBookOpen, LuChevronLeft, LuChevronRight } from "react-icons/lu";

interface ProjectDisciplinesSectionProps {
  disciplines: PublicDisciplineItem[];
}

const PAGE_SIZE = 5;

const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 24 : -24, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -24 : 24, opacity: 0 }),
};

const ProjectDisciplinesSection: React.FC<ProjectDisciplinesSectionProps> = ({ disciplines }) => {
  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);

  if (!disciplines || disciplines.length === 0) return null;

  const totalPages = Math.ceil(disciplines.length / PAGE_SIZE);
  const visible = disciplines.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const goTo = (next: number) => setPage([next, next > page ? 1 : -1]);

  return (
    <PageSectionCard
      title="Disciplinas"
      headerRight={<SectionCountChip count={disciplines.length} />}
    >
      <div className={clsx(styles.viewport, totalPages > 1 && styles.viewportPaged)}>
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.ul
            key={page}
            className={styles.list}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.18, ease: "easeInOut" }}
          >
            {visible.map((disc) => (
              <li key={disc.id}>
                <Link to={allProjectsByDisciplinePath(disc.id)} className={styles.item} title="Ver projetos desta disciplina">
                  <div className={styles.itemIcon}>
                    {disc.avatarUrl ? (
                      <img src={disc.avatarUrl} alt="" className={styles.itemImage} />
                    ) : (
                      <LuBookOpen size={18} strokeWidth={2} />
                    )}
                  </div>
                  <div className={styles.itemText}>
                    <span className={styles.discName}>{disc.name}</span>
                    {disc.description && <span className={styles.discDesc}>{disc.description}</span>}
                  </div>
                  <LuChevronRight size={16} className={styles.chevron} />
                </Link>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>

      {totalPages > 1 && (
        <div className={styles.pager}>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => goTo(page - 1)}
            disabled={page === 0}
            aria-label="Página anterior de disciplinas"
          >
            <LuChevronLeft size={14} />
          </button>
          <div className={styles.dots}>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                type="button"
                className={clsx(styles.dot, i === page && styles.dotActive)}
                onClick={() => goTo(i)}
                aria-label={`Página ${i + 1} de ${totalPages}`}
                aria-current={i === page}
              />
            ))}
          </div>
          <button
            type="button"
            className={styles.navBtn}
            onClick={() => goTo(page + 1)}
            disabled={page === totalPages - 1}
            aria-label="Próxima página de disciplinas"
          >
            <LuChevronRight size={14} />
          </button>
        </div>
      )}
    </PageSectionCard>
  );
};
export default ProjectDisciplinesSection;
