import React from "react";
import { LuCalendar, LuClock } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import { FaGraduationCap } from "react-icons/fa6";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { getTemplateVisibilityBadgeProps } from "@/features/templates/constants/templateVisibility.config";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import styles from "./DisciplineTemplateDetailsSidebar.module.scss";

interface DisciplineTemplateDetailsContentProps {
  template: TemplateDiscipline;
}

// Só leitura — sem form, sem footer de ação. Primeiro painel de "detalhes"
// (read-only) do app, não há precedente de RetractableSidebar nesse papel
// pra reaproveitar (os existentes são todos de edição).
const DisciplineTemplateDetailsContent: React.FC<
  DisciplineTemplateDetailsContentProps
> = ({ template }) => {
  const { user } = useUser();
  const visibilityBadge = getTemplateVisibilityBadgeProps(template.visibility);
  const isOwnedByCurrentUser = !!user?.id && user.id === template.ownerId;
  const responsibles = template.academicResponsibles ?? [];

  return (
    <div className={styles.content}>
      <div className={styles.header}>
        <AvatarWrap
          src={template.avatarUrl}
          alt={template.name}
          icon={FaGraduationCap}
          shape="rounded"
          size={88}
        />
        <div className={styles.headerText}>
          <h2 className={styles.name}>{template.name}</h2>
          <CustomBadge
            label={visibilityBadge.label}
            color={visibilityBadge.color}
            bgColor={visibilityBadge.bgColor}
            size="sm"
          />
        </div>
      </div>

      {template.description && (
        <section className={styles.section}>
          <span className={styles.sectionLabel}>Descrição</span>
          <p className={styles.description}>{template.description}</p>
        </section>
      )}

      {responsibles.length > 0 && (
        <section className={styles.section}>
          <span className={styles.sectionLabel}>Responsáveis acadêmicos</span>
          <div className={styles.responsiblesList}>
            {responsibles.map((responsible, index) => (
              <div
                key={responsible.id ?? `${responsible.name}-${index}`}
                className={styles.responsibleItem}
              >
                <AvatarWrap
                  src={responsible.avatarUrl}
                  alt={responsible.name}
                  icon={FaRegUser}
                  shape="circle"
                  size={28}
                />
                <span>{responsible.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {template.tags && template.tags.length > 0 && (
        <section className={styles.section}>
          <span className={styles.sectionLabel}>Tags</span>
          <div className={styles.tagsList}>
            {template.tags.map((tag) => (
              <span key={tag} className={styles.tagChip}>
                {tag}
              </span>
            ))}
          </div>
        </section>
      )}

      <section className={styles.statsRow}>
        <div className={styles.statItem}>
          <span className={styles.statValue}>{template.usageCount}</span>
          <span className={styles.statLabel}>
            uso{template.usageCount === 1 ? "" : "s"}
          </span>
        </div>
        {template.lastUsedAt && (
          <div className={styles.statItem}>
            <span className={styles.statValue}>
              {formatDateCompactLabel(template.lastUsedAt)}
            </span>
            <span className={styles.statLabel}>último uso</span>
          </div>
        )}
      </section>

      <section className={styles.metaList}>
        {isOwnedByCurrentUser && (
          <div className={styles.metaRow}>
            <FaRegUser size={13} />
            <span>Criado por você</span>
          </div>
        )}
        {template.createdAt && (
          <div className={styles.metaRow}>
            <LuCalendar size={13} />
            <span>Criado em {formatDateCompactLabel(template.createdAt)}</span>
          </div>
        )}
        {template.updatedAt && (
          <div className={styles.metaRow}>
            <LuClock size={13} />
            <span>
              Atualizado em {formatDateCompactLabel(template.updatedAt)}
            </span>
          </div>
        )}
      </section>
    </div>
  );
};

export default DisciplineTemplateDetailsContent;
