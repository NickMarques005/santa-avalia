import React from "react";
import clsx from "clsx";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import styles from "./MobileFormTemplateListCard.module.scss";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { MobileFormTemplateListCardProps } from "./types";
import { RiFileList3Line } from "react-icons/ri";
import { LuEllipsisVertical } from "react-icons/lu";

const MobileFormTemplateListCard: React.FC<MobileFormTemplateListCardProps> = ({
  formTemplate,
  className,
  onToggleMenu,
}) => {
  const sectionsCount = formTemplate.sections?.length ?? 0;
  const questionsCount =
    formTemplate.sections?.reduce(
      (acc, s) => acc + (s.content.length ?? 0),
      0,
    ) ?? 0;
  const authorName = formTemplate.templateAddedBy?.name ?? "—";
  const updatedLabel = formTemplate.updatedAt
    ? formatRelativeTimeFromNow(formTemplate.updatedAt)
    : "—";

  return (
    <article
      className={clsx(styles.card, className)}
      aria-roledescription="template-card"
    >
      {/* preview pequeno à esquerda */}
      <div className={styles.preview}>
        <div className={styles.previewInner}>
          <RiFileList3Line size={22} color="#fff" />
        </div>
      </div>

      {/* conteúdo principal */}
      <div className={styles.content}>
        <div className={styles.topRow}>
          <div className={styles.titleBlock}>
            <h3 className={styles.title} title={formTemplate.title}>
              {formTemplate.title}
            </h3>
            <div className={styles.metaInline}>
              <TextBadge text="Template" className={styles.templateBadge} />
              <span className={styles.smallMeta}>
                • {sectionsCount} seção{sectionsCount !== 1 ? "es" : ""} •{" "}
                {questionsCount} pergunta{questionsCount !== 1 ? "s" : ""}
              </span>
            </div>
          </div>

          <button
            className={styles.optionsButton}
            aria-label="Opções do template"
            onClick={onToggleMenu}
            type="button"
          >
            <LuEllipsisVertical size={16} color="#7a6b6b" />
          </button>
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.meta}>
            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Autor</span>
              <span className={styles.metaValue}>{authorName}</span>
            </div>

            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Atualizado</span>
              <span className={styles.metaValue}>{updatedLabel}</span>
            </div>
          </div>

          <div
            className={styles.shortDescription}
            title={formTemplate.description}
          >
            {formTemplate.description || "Sem descrição"}
          </div>
        </div>
      </div>
    </article>
  );
};

export default MobileFormTemplateListCard;
