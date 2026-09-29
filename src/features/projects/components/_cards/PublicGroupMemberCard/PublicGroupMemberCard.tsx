import React from "react";
import styles from "./PublicGroupMemberCard.module.scss";
import { PublicGroupMemberCardProps } from "./types";
import { LuCrown, LuUser } from "react-icons/lu";

const PublicGroupMemberCard: React.FC<PublicGroupMemberCardProps> = ({
  member,
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.avatarWrapper}>
        {member.avatar ? (
          <img
            src={member.avatar}
            alt={member.name}
            className={styles.avatar}
          />
        ) : (
          <div className={styles.avatarFallback}>
            <LuUser size={20} color="rgba(255,255,255,0.9)" />
          </div>
        )}
        {member.isLeader && (
          <div className={styles.leaderBadge} title="Líder do grupo">
            <LuCrown size={10} color="#fff" />
          </div>
        )}
      </div>

      <div className={styles.info}>
        <span className={styles.name}>{member.name}</span>

        <div className={styles.meta}>
          {member.isLeader && <span className={styles.leaderLabel}>Líder</span>}
          {member.ra && <span className={styles.ra}>RA: {member.ra}</span>}
        </div>

        {member.email && <span className={styles.email}>{member.email}</span>}
      </div>
    </div>
  );
};

export default PublicGroupMemberCard;
