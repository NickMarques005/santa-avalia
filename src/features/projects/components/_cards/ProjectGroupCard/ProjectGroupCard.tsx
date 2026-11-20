import React from "react";
import { TbFlask } from "react-icons/tb";
import CustomCollapsibleSection from "@/shared/components/composition/collapsible/CustomCollapsibleSection";
import ProjectThumb from "@/features/projects/components/ProjectThumb";
import styles from "./ProjectGroupCard.module.scss";

interface ProjectGroupCardProps {
  name: string;
  imageUrl?: string | null;
  discipline?: string | null;
  // Linha extra abaixo do nome (status, contagens…), ao lado da disciplina.
  meta?: React.ReactNode;
  // Lado direito do cabeçalho (contagem, nota…).
  extraContent?: React.ReactNode;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  onToggle?: (expanded: boolean) => void;
}

// Projeto recolhível com seus vínculos/avaliações dentro — o mesmo card no live do evento e na apresentação.
// Os filhos viram uma lista separada por divisores.
const ProjectGroupCard: React.FC<ProjectGroupCardProps> = ({
  name,
  imageUrl,
  discipline,
  meta,
  extraContent,
  children,
  defaultExpanded = false,
  onToggle,
}) => (
  <div className={styles.wrapper} data-thumb-host>
    <CustomCollapsibleSection
      defaultExpanded={defaultExpanded}
      onToggle={onToggle}
      titleContent={
        <div className={styles.titleBlock}>
          <ProjectThumb url={imageUrl} />
          <div className={styles.titleText}>
            <h2 className={styles.projectName} title={name}>
              {name}
            </h2>
            {(discipline || meta) && (
              <div className={styles.metaRow}>
                {discipline && (
                  <span className={styles.disciplineChip}>
                    <TbFlask size={12} />
                    {discipline}
                  </span>
                )}
                {meta}
              </div>
            )}
          </div>
        </div>
      }
      extraContent={extraContent}
      collapsibleContent={<div className={styles.list}>{children}</div>}
    />
  </div>
);

export default ProjectGroupCard;
