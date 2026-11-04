import React from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { LuFolderOpen, LuChevronLeft, LuChevronRight } from "react-icons/lu";
import SectionHeader from "../../../SectionHeader";
import styles from "./ProjectsSectionHeader.module.scss";

export interface ProjectsSectionHeaderProps {
  currentPage: number;
  pageCount: number;
  canScrollLeft: boolean;
  canScrollRight: boolean;
  onScrollPrev: () => void;
  onScrollNext: () => void;
}

const ProjectsSectionHeader: React.FC<ProjectsSectionHeaderProps> = ({
  currentPage,
  pageCount,
  canScrollLeft,
  canScrollRight,
  onScrollPrev,
  onScrollNext,
}) => {
  // Com uma única página não há o que navegar: sem contador nem botões
  const pagination =
    pageCount > 1 ? (
      <>
        <span className={styles.pageCounter} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={currentPage}
              className={styles.pageCurrent}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.12, ease: "easeOut" }}
            >
              {currentPage + 1}
            </motion.span>
          </AnimatePresence>
          {" / "}
          {pageCount}
        </span>
        <button
          type="button"
          className={styles.navButton}
          onClick={onScrollPrev}
          disabled={!canScrollLeft}
          aria-label="Projetos anteriores"
        >
          <LuChevronLeft size={18} />
        </button>
        <button
          type="button"
          className={clsx(styles.navButton, styles.navButtonPrimary)}
          onClick={onScrollNext}
          disabled={!canScrollRight}
          aria-label="Próximos projetos"
        >
          <LuChevronRight size={18} />
        </button>
      </>
    ) : undefined;

  return (
    <SectionHeader
      icon={<LuFolderOpen size={17} />}
      eyebrow="Projetos do evento"
      titleId="event-projects-title"
      title="Conheça os projetos em destaque"
      subtitle="Explore os projetos desenvolvidos durante o evento e descubra as ideias que estão moldando o futuro."
      actions={pagination}
    />
  );
};

export default ProjectsSectionHeader;
