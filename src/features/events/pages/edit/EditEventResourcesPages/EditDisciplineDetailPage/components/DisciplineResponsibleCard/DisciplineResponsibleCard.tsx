import React from "react";
import { FaUser } from "react-icons/fa6";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import { AcademicResponsible } from "@/features/disciplines/types/discipline.types";
import styles from "./DisciplineResponsibleCard.module.scss";

interface DisciplineResponsibleCardProps {
  responsible: AcademicResponsible;
}

const DisciplineResponsibleCard: React.FC<DisciplineResponsibleCardProps> = ({
  responsible,
}) => {
  return (
    <div className={styles.card}>
      <AvatarWrap
        src={responsible.avatarUrl}
        alt={responsible.name}
        icon={FaUser}
        shape="circle"
        size={44}
      />
      <div className={styles.info}>
        <span className={styles.name}>{responsible.name}</span>
        <span className={styles.subInfo}>
          {responsible.username ? `@${responsible.username}` : "Professor(a) responsável"}
        </span>
      </div>
    </div>
  );
};

export default DisciplineResponsibleCard;
