import React from "react";
import styles from "./ProjectSection.module.scss";
import { ProjectSectionProps } from "./types";
import { RiFolderOpenFill } from "react-icons/ri";

const ProjectSection: React.FC<ProjectSectionProps> = ({
  projectName,
  projectImage,
}) => {
  return (
    <section className={styles.sectionProject}>
      <h4 className={styles.sectionTitle}>Projeto</h4>
      <div className={styles.projectCard}>
        {projectImage ? (
          <img
            src={projectImage}
            alt={projectName}
            className={styles.projectImage}
          />
        ) : (
          <div className={styles.projectIcon}>
            <RiFolderOpenFill size={20} color="#fff" />
          </div>
        )}
        <span className={styles.projectName}>
          {projectName || "Sem projeto"}
        </span>
      </div>
    </section>
  );
};

export default ProjectSection;
