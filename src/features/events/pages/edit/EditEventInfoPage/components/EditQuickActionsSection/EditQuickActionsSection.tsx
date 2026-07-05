import React from "react";
import styles from "./EditQuickActionsSection.module.scss";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import {
  MdContentCopy,
  MdDownload,
  MdStop,
  MdDelete,
  MdChevronRight,
  MdBolt,
} from "react-icons/md";

interface EditQuickActionsSectionProps {
  currentEvent: AcademicEvent;
}

interface QuickAction {
  icon: React.ElementType;
  label: string;
  description: string;
  danger?: boolean;
  onClick?: () => void;
}

const EditQuickActionsSection: React.FC<EditQuickActionsSectionProps> = () => {
  const actions: QuickAction[] = [
    {
      icon: MdContentCopy,
      label: "Duplicar evento",
      description: "Criar uma cópia deste evento",
    },
    {
      icon: MdDownload,
      label: "Exportar dados",
      description: "Baixar dados do evento",
    },
    {
      icon: MdStop,
      label: "Encerrar evento",
      description: "Marcar evento como finalizado",
    },
    {
      icon: MdDelete,
      label: "Excluir evento",
      description: "Esta ação não pode ser desfeita",
      danger: true,
    },
  ];

  return (
    <div className={styles.sectionWrapper}>
      <ContentSection
        title="Ações Rápidas"
        groupIcon={MdBolt}
        groupIconSize={20}
        hasDivider={false}
      >
        <div className={styles.actionsList}>
          {actions.map(
            ({ icon: Icon, label, description, danger, onClick }) => (
              <button
                key={label}
                className={styles.actionRow}
                data-danger={danger || undefined}
                type="button"
                onClick={onClick}
              >
                <div className={styles.actionLeft}>
                  <div
                    className={styles.actionIconBox}
                    data-danger={danger || undefined}
                  >
                    <Icon size={18} color="currentColor" />
                  </div>
                  <div className={styles.actionText}>
                    <span className={styles.actionLabel}>{label}</span>
                    <span className={styles.actionDescription}>
                      {description}
                    </span>
                  </div>
                </div>
                <MdChevronRight size={18} color="#9ca3af" />
              </button>
            ),
          )}
        </div>
      </ContentSection>
    </div>
  );
};

export default EditQuickActionsSection;
