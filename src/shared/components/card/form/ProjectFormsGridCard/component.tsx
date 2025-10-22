import React from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import TextBadge from "@/shared/components/badge/TextBadge";
import styles from "./ProjectFormsGridCard.module.scss";
import { ProjectFormsGridCardProps } from "./types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";

const statusLabelMap: Record<string, string> = {
  draft: "Rascunho",
  published: "Publicado",
};

const ProjectFormsGridCard: React.FC<ProjectFormsGridCardProps> = ({
  form,
  className,
  onToggleMenu,
}) => {
  const statusLabel = statusLabelMap[form.status] ?? form.status;

  return (
    <article
      className={clsx(styles.card, className, form.status === "draft" && styles.draft)}
    >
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
              <BaseIcon name="TbFileTextSpark" size={24} color="#fff" />
            </div>
            <div className={styles.titleBlock}>
              <h3 className={styles.title} title={form.title}>{form.title}</h3>
              <div className={styles.subtitle}>
                <TextBadge
                  text={statusLabel}
                  className={clsx(
                    styles.statusBadge,
                    form.status === "draft" ? styles.badgeDraft : styles.badgePublished
                  )}
                />
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <button
              className={styles.optionsButton}
              aria-label="Opções"
              onClick={onToggleMenu}
            >
              <BaseIcon name="FaEllipsisVertical" size={16} color="#6b7280" />
            </button>
          </div>
        </div>

        {/* Projeto e evento */}
        <div className={styles.rowInfo}>
          <div className={styles.infoItem}>
            <BaseIcon name="FaFolder" size={14} color="#6b7280" />
            <span>{form.projectName}</span>
          </div>
          {form.eventName && (
            <div className={styles.infoItem}>
              <BaseIcon name="FaCalendar" size={14} color="#6b7280" />
              <span>{form.eventName}</span>
            </div>
          )}
        </div>

        {/* Usuários ativos */}
        <div className={styles.rowInfo}>
          <BaseIcon name="FaUserFriends" size={14} color="#6b7280" />
          <span>{form.activeUsers.length} trabalhando agora</span>
        </div>

        {/* Última atualização e descrição */}
        <div className={styles.rowBottom}>
          <div className={styles.meta}>
            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Última atualização:</span>
              <span className={styles.metaValue}>
                {formatRelativeTimeFromNow(form.updatedAt)}
              </span>
            </div>
            <div className={styles.description} title={form.description}>
              {form.description || "Sem descrição"}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectFormsGridCard;