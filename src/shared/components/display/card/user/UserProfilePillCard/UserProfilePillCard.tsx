import React from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import styles from "./UserProfilePillCard.module.scss";
import { UserProfilePillCardProps } from "./types";
import { FaUser } from "react-icons/fa6";
const UserProfilePillCard: React.FC<UserProfilePillCardProps> = ({
  user,
  to,
  onClick,
  className
}) => {
  const content = <>
      <div className={styles.avatar}>
        {user.avatar ? <img src={user.avatar} alt={user.name} className={styles.avatarImage} /> : <div className={styles.avatarFallback}>
            <FaUser size={14} color="#9ca3af" />
          </div>}
      </div>

      <div className={styles.info}>
        <span className={styles.name} title={user.name}>
          {user.name}
        </span>
        {user.username && <span className={styles.username}>@{user.username}</span>}
      </div>
    </>;
  const pillClass = clsx(styles.pill, className);
  if (to) {
    return <Link to={to} onClick={onClick} className={pillClass} aria-label={`Ver perfil de ${user.name}`}>
        {content}
      </Link>;
  }
  return <div role="button" tabIndex={0} onClick={onClick} onKeyDown={e => e.key === "Enter" && onClick?.()} className={pillClass} aria-label={`Ver perfil de ${user.name}`}>
      {content}
    </div>;
};
export default UserProfilePillCard;