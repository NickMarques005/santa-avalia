import React from "react";
import { LuGraduationCap } from "react-icons/lu";
import styles from "./LiveProjectDisciplinesSection.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import type { DisciplineItem } from "@/features/disciplines/types/discipline.types";

interface LiveProjectDisciplinesSectionProps {
  disciplines: DisciplineItem[];
  isLoading?: boolean;
}

const LiveProjectDisciplinesSection: React.FC<LiveProjectDisciplinesSectionProps> = ({
  disciplines,
  isLoading = false,
}) => {
  return (
    <PageSectionCard
      title="Disciplinas"
      description="Disciplinas acadêmicas vinculadas a este projeto"
      icon={LuGraduationCap}
      iconSize={18}
      hasDivider={false}
    >
      {isLoading ? (
        <div className={styles.grid} aria-busy="true">
          {[0, 1].map((index) => (
            <div key={index} className={styles.skeletonCard} />
          ))}
        </div>
      ) : disciplines.length === 0 ? (
        <p className={styles.empty}>Nenhuma disciplina vinculada a este projeto.</p>
      ) : (
        <div className={styles.grid}>
          {disciplines.map((discipline) => (
            <div key={discipline.id} className={styles.card}>
              <AvatarWrap
                src={discipline.avatarUrl}
                alt={discipline.name}
                icon={LuGraduationCap}
                shape="rounded"
                size={44}
                fallbackIconSize={24}
                scheme="lagoon"
                variant="glass"
              />
              <div className={styles.cardBody}>
                <h3 className={styles.name}>{discipline.name}</h3>
                {discipline.description ? (
                  <p className={styles.description}>{discipline.description}</p>
                ) : (
                  <p className={styles.descriptionEmpty}>Sem descrição cadastrada</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </PageSectionCard>
  );
};

export default LiveProjectDisciplinesSection;
