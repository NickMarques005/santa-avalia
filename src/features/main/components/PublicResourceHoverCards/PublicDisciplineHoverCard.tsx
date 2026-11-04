import React from "react";
import { MdSchool } from "react-icons/md";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import type { DisciplineItem } from "@/features/disciplines/types/discipline.types";
import styles from "./PublicResourceHoverCards.module.scss";

const PublicDisciplineHoverCard: React.FC<{ discipline: DisciplineItem }> = ({
  discipline,
}) => (
  <div className={styles.card}>
    <div className={styles.accent} aria-hidden="true" />
    <div className={styles.body}>
      <div className={styles.headerRow}>
        <AvatarWrap
          src={discipline.avatarUrl}
          alt={discipline.name}
          icon={MdSchool}
          shape="rounded"
          fallbackIconSize={24}
          size={44}
        />
        <div className={styles.headerText}>
          <span className={styles.eyebrow}>Disciplina</span>
          <h4 className={styles.name}>{discipline.name}</h4>
        </div>
      </div>
      {discipline.description ? (
        <p className={styles.description}>{discipline.description}</p>
      ) : (
        <span className={styles.muted}>Esta disciplina não tem descrição.</span>
      )}
    </div>
  </div>
);

export default PublicDisciplineHoverCard;
