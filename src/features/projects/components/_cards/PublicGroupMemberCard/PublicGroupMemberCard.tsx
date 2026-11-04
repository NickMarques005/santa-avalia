import React from "react";
import styles from "./PublicGroupMemberCard.module.scss";
import { PublicGroupMemberCardProps } from "./types";
import { LuCrown } from "react-icons/lu";
import { FaUser } from "react-icons/fa";

// Tons pastel do avatar sem foto (estável por integrante).
const FALLBACK_TONES = ["#c97b8f", "#7c93b8", "#e0a64f", "#8baa8b"];
const toneFor = (id: string) =>
  FALLBACK_TONES[[...id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % FALLBACK_TONES.length];

const PublicGroupMemberCard: React.FC<PublicGroupMemberCardProps> = ({
  member,
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.avatarWrapper}>
        {member.avatarUrl ? (
          <img
            src={member.avatarUrl}
            alt={member.name}
            className={styles.avatar}
          />
        ) : (
          <div
            className={styles.avatarFallback}
            style={{ background: toneFor(member.id) }}
          >
            <FaUser size={18} color="#fff" />
          </div>
        )}
        {member.isLeader && (
          <div className={styles.leaderBadge} title="Líder do grupo">
            <LuCrown size={13} color="#fff" />
          </div>
        )}
      </div>

      <div className={styles.info}>
        <span className={styles.name}>{member.name}</span>
        {member.isLeader && <span className={styles.leaderLabel}>Líder</span>}
      </div>
    </div>
  );
};

export default PublicGroupMemberCard;
