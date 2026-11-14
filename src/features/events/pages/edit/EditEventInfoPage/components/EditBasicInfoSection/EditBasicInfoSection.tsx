import React from "react";
import styles from "./EditBasicInfoSection.module.scss";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import images from "@/shared/utils/ui/images/images";
import { AcademicEvent } from "@/features/events/types/event.types";
import { LuInfo } from "react-icons/lu";
import { MdImage, MdLink } from "react-icons/md";
import {
  TbCalendarPlus,
  TbCalendarStats,
  TbSend,
  TbRefreshAlert,
  TbCircleCheck,
  TbTrash,
} from "react-icons/tb";
import { LuArchive } from "react-icons/lu";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";

interface EditBasicInfoSectionProps {
  currentEvent: AcademicEvent;
}

const resolveLifecycleLabel = (
  event: AcademicEvent,
): { label: string; state: "active" | "archived" | "deleted" } => {
  if (event.deletedAt) return { label: "Deletado", state: "deleted" };
  if (event.archivedAt) return { label: "Arquivado", state: "archived" };
  return { label: "Ativo", state: "active" };
};

interface MetaRowConfig {
  key: string;
  label: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  getValue: (event: AcademicEvent) => string | null;
  emptyLabel?: string;
  isStatus?: true;
}

const LIFECYCLE_STYLE: Record<
  "active" | "archived" | "deleted",
  { icon: React.ElementType; iconBg: string; iconColor: string }
> = {
  active: {
    icon: TbCircleCheck,
    iconBg: "rgba(22,163,74,0.09)",
    iconColor: "#16a34a",
  },
  archived: {
    icon: LuArchive,
    iconBg: "rgba(234,88,12,0.09)",
    iconColor: "#c2410c",
  },
  deleted: {
    icon: TbTrash,
    iconBg: "rgba(220,38,38,0.09)",
    iconColor: "#dc2626",
  },
};

const META_ROWS: MetaRowConfig[] = [
  {
    key: "createdAt",
    label: "Criado em",
    icon: TbCalendarPlus,
    iconBg: "rgba(99,102,241,0.09)",
    iconColor: "#6366f1",
    getValue: (e) => (e.createdAt ? formatDateCompactLabel(e.createdAt) : null),
  },
  {
    key: "updatedAt",
    label: "Atualizado",
    icon: TbCalendarStats,
    iconBg: "rgba(8,145,178,0.09)",
    iconColor: "#0891b2",
    getValue: (e) => (e.updatedAt ? formatDateCompactLabel(e.updatedAt) : null),
  },
  {
    key: "publishedAt",
    label: "Publicado em",
    icon: TbSend,
    iconBg: "rgba(22,163,74,0.09)",
    iconColor: "#16a34a",
    getValue: (e) =>
      e.publishedAt ? formatDateCompactLabel(e.publishedAt) : null,
    emptyLabel: "Não publicado",
  },
  {
    key: "lifecycle",
    label: "Lifecycle",
    icon: TbRefreshAlert,
    iconBg: "rgba(107,114,128,0.09)",
    iconColor: "#9ca3af",
    getValue: () => null,
    isStatus: true,
  },
];

const EditBasicInfoSection: React.FC<EditBasicInfoSectionProps> = ({
  currentEvent,
}) => {
  const eventImageUrl = currentEvent.image?.url ?? null;
  const decorUrl = images.event_images.logo.santaavalia_event_vector_icon;
  const slug = currentEvent.slug ? `/${currentEvent.slug}` : null;
  const lifecycle = resolveLifecycleLabel(currentEvent);
  const lifecycleStyle = LIFECYCLE_STYLE[lifecycle.state];

  return (
    <div className={styles.sectionWrapper}>
      <ContentSection
        title="Informações Básicas"
        groupIcon={LuInfo}
        groupIconSize={20}
        hasDivider={false}
      >
        {/* Imagem */}
        <div className={styles.imageWrap}>
          <div className={styles.imageFrame}>
            {eventImageUrl ? (
              <div className={styles.imageInner}>
                <div
                  className={styles.eventImage}
                  style={{ backgroundImage: `url(${eventImageUrl})` }}
                  aria-hidden="true"
                />
                <div className={styles.overlayBadge} aria-hidden="true">
                  <img
                    src={decorUrl}
                    alt=""
                    className={styles.overlayBadgeImg}
                    loading="lazy"
                  />
                </div>
              </div>
            ) : (
              <div className={styles.imagePlaceholder}>
                <div className={styles.placeholderIcon}>
                  <MdImage size={36} color="#a8b1c2" />
                </div>
                <span className={styles.placeholderText}>
                  Adicione uma imagem ao evento
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Campos */}
        <div className={styles.fieldsList}>
          <div className={styles.fieldRow}>
            <span className={styles.fieldLabel}>Nome do Evento</span>
            <span className={styles.fieldValue}>{currentEvent.name}</span>
          </div>

          {slug && (
            <div className={styles.fieldRow}>
              <span className={styles.fieldLabel}>Slug</span>
              <div className={styles.slugValue}>
                <MdLink size={16} color="#c31432" />
                <span>{slug}</span>
              </div>
            </div>
          )}

          <div className={styles.fieldRow}>
            <span className={styles.fieldLabel}>Descrição Curta</span>
            {currentEvent.shortDescription ? (
              <span className={styles.fieldValue}>
                {currentEvent.shortDescription}
              </span>
            ) : (
              <span className={styles.fieldValueEmpty}>Não informada</span>
            )}
          </div>

          <div className={`${styles.fieldRow} ${styles.fieldRowGrow}`}>
            <span className={styles.fieldLabel}>Descrição Completa</span>
            {currentEvent.description ? (
              <p className={styles.fullDescription} tabIndex={0}>
                {currentEvent.description}
              </p>
            ) : (
              <span className={styles.fieldValueEmpty}>Não informada</span>
            )}
          </div>

          {/* Metadados */}
          <div className={styles.metaDivider}>
            <span className={styles.metaDividerLabel}>Metadados</span>
          </div>

          <div className={styles.metaList}>
            {META_ROWS.map(
              ({
                key,
                label,
                icon: Icon,
                iconBg,
                iconColor,
                getValue,
                emptyLabel,
                isStatus,
              }) => {
                // Lifecycle sobrescreve ícone e cores dinamicamente
                const resolvedIcon = isStatus ? lifecycleStyle.icon : Icon;
                const resolvedBg = isStatus ? lifecycleStyle.iconBg : iconBg;
                const resolvedColor = isStatus
                  ? lifecycleStyle.iconColor
                  : iconColor;
                const ResolvedIcon = resolvedIcon;

                const value = getValue(currentEvent);

                return (
                  <div key={key} className={styles.metaRow}>
                    <div className={styles.metaRowLeft}>
                      <div
                        className={styles.metaIconWrap}
                        style={{ background: resolvedBg }}
                      >
                        <ResolvedIcon size={16} color={resolvedColor} />
                      </div>
                      <span className={styles.metaLabel}>{label}</span>
                    </div>

                    {isStatus ? (
                      <span
                        className={styles.metaBadge}
                        data-state={lifecycle.state}
                      >
                        {lifecycle.label}
                      </span>
                    ) : value ? (
                      <span className={styles.metaValue}>{value}</span>
                    ) : (
                      <span className={styles.metaValueEmpty}>
                        {emptyLabel ?? "—"}
                      </span>
                    )}
                  </div>
                );
              },
            )}
          </div>
        </div>
      </ContentSection>
    </div>
  );
};

export default EditBasicInfoSection;
