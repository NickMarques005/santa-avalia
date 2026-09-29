import React from "react";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import BasePillsList from "@/shared/components/display/list/BasePillsList";
import DisciplineManagementRemovableCard from "@/features/disciplines/components/_cards/DisciplineManagementRemovableCard";
import { ConfigureDisciplinesSectionProps } from "./types";
import styles from "./ConfigureDisciplinesSection.module.scss";

const ConfigureDisciplinesSection: React.FC<ConfigureDisciplinesSectionProps> = ({
  drafts,
  invalidIds,
  onRemove,
  selectedId,
  onSelect,
}) => {
  const handleRemove = (id: string) => {
    onRemove(id);
    if (id === selectedId) onSelect(null);
  };

  return (
    <ContentSection
      title={`Disciplinas configuradas (${drafts.length})`}
      description="Selecione uma disciplina na lista para configurar seus dados."
    >
      <BasePillsList
        items={drafts}
        containerClassName={styles.listWrapper}
        listClassName={styles.list}
        emptyComponent={
          <div className={styles.empty}>
            Adicione disciplinas acima (nomes ou templates) para começar a configurar.
          </div>
        }
        renderPill={({ item }) => (
          <DisciplineManagementRemovableCard
            key={item.id}
            discipline={item}
            selected={item.id === selectedId}
            invalid={!!invalidIds[item.id]}
            onSelect={() => onSelect(item.id)}
            onRemove={() => handleRemove(item.id)}
          />
        )}
      />
    </ContentSection>
  );
};

export default ConfigureDisciplinesSection;
