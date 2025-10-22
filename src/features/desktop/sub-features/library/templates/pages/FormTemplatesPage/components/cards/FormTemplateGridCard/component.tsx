import React from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import TextBadge from "@/shared/components/badge/TextBadge";
import styles from "./FormTemplateGridCard.module.scss";
import { FormTemplate } from "@/shared/types/features/form/form.types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";

export interface FormTemplateGridCardProps {
  formTemplate: FormTemplate;
  className?: string;
  onToggleMenu?: () => void;
  isMenuOpen?: boolean;
}

const FormTemplateGridCard: React.FC<FormTemplateGridCardProps> = ({
  formTemplate,
  className,
  onToggleMenu,
}) => {
  const sectionsCount = formTemplate.sections?.length ?? 0;
  const questionsCount = formTemplate.sections?.reduce((acc, s) => acc + (s.questions?.length ?? 0), 0) ?? 0;
  const authorName = formTemplate.templateAddedBy?.name ?? "—";
  const updatedLabel = formTemplate.updatedAt ? formatRelativeTimeFromNow(formTemplate.updatedAt) : "—";

  return (
    <article className={clsx(styles.card, className)} aria-roledescription="template-card">
      {/* Preview */}
      <div className={styles.preview}>
        <div className={styles.previewInner}>
          <span className={styles.previewLabel}>Pré-visualização</span>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.rowTop}>
          <div className={styles.iconAndTitle}>
            <div className={styles.iconContainer}>
              <BaseIcon name="RiFileList3Line" size={20} color="#fff" />
            </div>

            <div className={styles.titleBlock}>
              <h3 className={styles.title} title={formTemplate.title}>{formTemplate.title}</h3>
              <div className={styles.subtitle}>
                <TextBadge text="Template" className={styles.templateBadge} />
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <button
              className={styles.optionsButton}
              aria-label="Opções do template"
              onClick={onToggleMenu}
              type="button"
            >
              <BaseIcon name="FaEllipsisVertical" size={16} color="#7a6b6b" />
            </button>
          </div>
        </div>

        <div className={styles.rowInfo}>
          <div className={styles.metaRowLeft}>
            <BaseIcon name="FaLayerGroup" size={14} />
            <span>{sectionsCount} seç{sectionsCount !== 1 ? "ões" : "ão"}</span>
          </div>

          <div className={styles.metaRowLeft}>
            <BaseIcon name="FaListUl" size={14} />
            <span>{questionsCount} pergunta{questionsCount !== 1 ? "s" : ""}</span>
          </div>
        </div>

        <div className={styles.rowBottom}>
          <div className={styles.meta}>
            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Autor:</span>
              <span className={styles.metaValue}>{authorName}</span>
            </div>
            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Atualizado:</span>
              <span className={styles.metaValue}>{updatedLabel}</span>
            </div>
          </div>

          <div className={styles.shortDescription} title={formTemplate.description}>
            {formTemplate.description || "Sem descrição"}
          </div>
        </div>
      </div>
    </article>
  );
};

export default FormTemplateGridCard;