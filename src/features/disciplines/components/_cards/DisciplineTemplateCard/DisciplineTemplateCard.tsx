import React from "react";
import { TbCube } from "react-icons/tb";
import { FaGraduationCap } from "react-icons/fa6";
import { LuPlus } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./DisciplineTemplateCard.module.scss";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";

interface DisciplineTemplateCardProps {
  template: TemplateDiscipline;
  onAdd?: (template: TemplateDiscipline) => void;
  isAdding?: boolean;
}

const DisciplineTemplateCard: React.FC<DisciplineTemplateCardProps> = ({
  template,
  onAdd,
  isAdding = false,
}) => (
  <div className={styles.card}>
    <div className={styles.iconWrapper}>
      <div className={styles.icon}>
        {template.avatarUrl ? (
          <img
            src={template.avatarUrl}
            alt={template.name}
            className={styles.avatar}
          />
        ) : (
          <FaGraduationCap size={18} color="#fff" />
        )}
      </div>
      <div className={styles.templateBadge}>
        <TbCube size={11} color="#374151" />
      </div>
    </div>

    <div className={styles.info}>
      <span className={styles.name}>{template.name}</span>
      {template.description && (
        <span className={styles.description}>{template.description}</span>
      )}
      {template.usageCount > 0 && (
        <span className={styles.usage}>Usado {template.usageCount}x</span>
      )}
    </div>

    <Button
      variant="outline"
      scheme="primary"
      size="sm"
      leftIcon={LuPlus}
      onClick={() => onAdd?.(template)}
      disabled={isAdding}
      className={styles.addButton}
    >
      Adicionar
    </Button>
  </div>
);

export default DisciplineTemplateCard;
