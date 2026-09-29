import React from "react";
import clsx from "clsx";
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
}) => (
  <SectionHeader
    icon={<LuFolderOpen size={17} />}
    eyebrow="Projetos do evento"
    titleId="event-projects-title"
    title="Conheça os projetos em destaque"
    subtitle="Explore os projetos desenvolvidos durante o evento e descubra as ideias que estão moldando o futuro."
    actions={
      <>
        <span className={styles.pageCounter}>
          {currentPage + 1} / {pageCount}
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
    }
  />
);

export default ProjectsSectionHeader;
