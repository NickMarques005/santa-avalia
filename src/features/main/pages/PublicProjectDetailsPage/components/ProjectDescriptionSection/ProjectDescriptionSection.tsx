import React from "react";
import styles from "./ProjectDescriptionSection.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import { LuInfo } from "react-icons/lu";
interface ProjectDescriptionSectionProps {
  description: string | null;
  longDescription?: string | null;
}
const ProjectDescriptionSection: React.FC<ProjectDescriptionSectionProps> = ({
  description,
  longDescription,
}) => {
  const fullText = longDescription || description;
  const paragraphs = fullText
    ? fullText.split("\n").filter((p) => p.trim().length > 0)
    : [];
  const hasDescription = paragraphs.length > 0;
  return (
    <MidSection title="Sobre o Projeto">
      <div className={styles.body}>
        {hasDescription ? (
          <div className={styles.textBody}>
            {paragraphs.map((p, i) => (
              <p key={i} className={styles.paragraph}>
                {p}
              </p>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <LuInfo size={20} color="currentColor" />
            <span>Nenhuma descrição disponível para este projeto.</span>
          </div>
        )}
      </div>
    </MidSection>
  );
};
export default ProjectDescriptionSection;
