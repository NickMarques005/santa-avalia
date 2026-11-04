import React from "react";
import styles from "./ProjectDescriptionSection.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import { LuInfo } from "react-icons/lu";

interface ProjectDescriptionSectionProps {
  description: string | null;
}

const ProjectDescriptionSection: React.FC<ProjectDescriptionSectionProps> = ({
  description,
}) => {
  const paragraphs = description
    ? description.split("\n").filter((p) => p.trim().length > 0)
    : [];

  return (
    <PageSectionCard title="Sobre o Projeto">
      <div className={styles.body}>
        {paragraphs.length > 0 ? (
          paragraphs.map((p, i) => (
            <p key={i} className={styles.paragraph}>
              {p}
            </p>
          ))
        ) : (
          <div className={styles.emptyState}>
            <LuInfo size={18} color="currentColor" />
            <span>Nenhuma descrição disponível para este projeto.</span>
          </div>
        )}
      </div>
    </PageSectionCard>
  );
};

export default ProjectDescriptionSection;
