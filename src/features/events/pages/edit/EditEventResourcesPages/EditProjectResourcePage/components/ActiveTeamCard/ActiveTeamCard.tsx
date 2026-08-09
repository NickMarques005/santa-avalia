import React from "react";
import { LuArrowRight } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { getInitials } from "@/shared/utils/string/getInitials";
import styles from "./ActiveTeamCard.module.scss";
import { ActiveTeamMember } from "@/features/events/mocks/eventResourcesMockData";

interface ActiveTeamCardProps {
  members: ActiveTeamMember[];
}

const ActiveTeamCard: React.FC<ActiveTeamCardProps> = ({ members }) => (
  <PageSectionCard title="Equipe ativa">
    <div className={styles.list}>
      {members.map((member) => (
        <div key={member.id} className={styles.item}>
          <div className={styles.avatar}>
            {member.avatarUrl ? (
              <img src={member.avatarUrl} alt={member.name} />
            ) : (
              <span>{getInitials(member.name)}</span>
            )}
          </div>
          <div className={styles.info}>
            <span className={styles.name}>{member.name}</span>
            <span className={styles.role}>{member.role}</span>
          </div>
          <span className={styles.projectsCount}>{member.projectsCount} projetos</span>
        </div>
      ))}
    </div>

    <ButtonLink
      href="#"
      variant="outline"
      scheme="primary"
      rightIcon={LuArrowRight}
      className={styles.viewAllLink}
    >
      Ver todos os membros
    </ButtonLink>
  </PageSectionCard>
);

export default ActiveTeamCard;
