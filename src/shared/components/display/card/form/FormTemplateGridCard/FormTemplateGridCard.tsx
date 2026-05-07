import React from "react";
import clsx from "clsx";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import styles from "./FormTemplateGridCard.module.scss";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { FormTemplateGridCardProps } from "./types";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import { RiFileList3Line } from "react-icons/ri";
import { FaEllipsisVertical, FaLayerGroup, FaListUl } from "react-icons/fa6";
const FormTemplateGridCard: React.FC<FormTemplateGridCardProps> = ({
  formTemplate,
  className,
  onToggleMenu
}) => {
  const sectionsCount = formTemplate.sections?.length ?? 0;
  const questionsCount = formTemplate.sections?.reduce((acc, section) => {
    const contentQuestions = section.content?.filter(item => item.type === 'question') ?? [];
    return acc + contentQuestions.length;
  }, 0) ?? 0;
  const authorName = formTemplate.templateAddedBy?.name ?? "—";
  const updatedLabel = formTemplate.updatedAt ? formatRelativeTimeFromNow(formTemplate.updatedAt) : "—";
  return <article className={clsx(styles.card, className)} aria-roledescription="template-card">
      {/* Preview */}
      <div className={styles.preview}>
        {formTemplate.formSnapshotUrl ? <img src={formTemplate.formSnapshotUrl} alt={`Preview de ${formTemplate.title}`} className={styles.previewImage} /> : <div className={styles.previewInner}>
            <span className={styles.previewLabel}>Pré-visualização</span>
          </div>}
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.rowTop}>
          <div className={styles.iconAndTitle}>
            <div className={styles.iconContainer}>
              <RiFileList3Line size={20} color="#fff" />
            </div>

            <div className={styles.titleBlock}>
              <h3 className={styles.title} title={formTemplate.title}>{formTemplate.title}</h3>
              <div className={styles.subtitle}>
                <TextBadge text="Template" className={styles.templateBadge} />
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.optionsButton} aria-label="Opções do template" onClick={onToggleMenu} type="button">
              <FaEllipsisVertical size={16} color="#7a6b6b" />
            </button>
          </div>
        </div>

        <div className={styles.rowInfo}>
          <div className={styles.metaRowLeft}>
            <FaLayerGroup size={14} color="currentColor" />
            <span>{sectionsCount} seç{sectionsCount !== 1 ? "ões" : "ão"}</span>
          </div>

          <div className={styles.metaRowLeft}>
            <FaListUl size={14} color="currentColor" />
            <span>{questionsCount} pergunta{questionsCount !== 1 ? "s" : ""}</span>
          </div>
        </div>

        <BaseDivider margin={"4px 0"} maxWidth={"80%"} style={{
        alignSelf: "center"
      }} />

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
        </div>
      </div>
    </article>;
};
export default FormTemplateGridCard;