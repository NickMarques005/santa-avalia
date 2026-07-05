import React from "react";
import styles from "./EditMetadataSection.module.scss";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import {
  MdOutlineInfo,
  MdAddCircleOutline,
  MdUpdate,
  MdPublish,
  MdAutorenew,
} from "react-icons/md";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";

interface EditMetadataSectionProps {
  currentEvent: AcademicEvent;
}

// WithLifecycle normalmente resolve para { deletedAt?, archivedAt? }
// "Ativo" = sem deletedAt nem archivedAt
const resolveLifecycleLabel = (
  event: AcademicEvent,
): { label: string; active: boolean } => {
  if (event.deletedAt) return { label: "Deletado", active: false };
  if (event.archivedAt) return { label: "Arquivado", active: false };
  return { label: "Ativo", active: true };
};

const EditMetadataSection: React.FC<EditMetadataSectionProps> = ({
  currentEvent,
}) => {
  const lifecycle = resolveLifecycleLabel(currentEvent);

  const rows = [
    {
      icon: MdAddCircleOutline,
      label: "Criado em",
      value: currentEvent.createdAt
        ? formatDateCompactLabel(currentEvent.createdAt)
        : "—",
    },
    {
      icon: MdUpdate,
      label: "Atualizado",
      value: currentEvent.updatedAt
        ? formatDateCompactLabel(currentEvent.updatedAt)
        : "—",
    },
    {
      icon: MdPublish,
      label: "Publicado em",
      value: currentEvent.publishedAt
        ? formatDateCompactLabel(currentEvent.publishedAt)
        : "Ainda não publicado",
    },
    {
      icon: MdAutorenew,
      label: "Lifecycle",
      value: lifecycle.label,
      isStatus: true,
      active: lifecycle.active,
    },
  ];

  return (
    <div className={styles.sectionWrapper}>
      <ContentSection
        title="Metadados"
        groupIcon={MdOutlineInfo}
        groupIconSize={20}
        hasDivider={false}
      >
        <div className={styles.metaList}>
          {rows.map(({ icon: Icon, label, value, isStatus, active }) => (
            <div key={label} className={styles.metaRow}>
              <div className={styles.metaLeft}>
                <Icon size={16} color="#9ca3af" />
                <span className={styles.metaLabel}>{label}</span>
              </div>
              {isStatus ? (
                <span className={styles.statusBadge} data-active={active}>
                  {value}
                </span>
              ) : (
                <span className={styles.metaValue}>{value}</span>
              )}
            </div>
          ))}
        </div>
      </ContentSection>
    </div>
  );
};

export default EditMetadataSection;
