import React from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import styles from "./UserProfileCard.module.scss";
import { UserProfileCardProps } from "./types";
import RoleBadge from "@/shared/components/primitives/badge/RoleBadge";
import { FaUser } from "react-icons/fa6";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { profileViewPath } from "@/shared/constants/paths/main/profilePaths";
import {
  useUserCardActions,
  type UserCardAction,
} from "@/features/user/hooks/useUserCardActions";

const roleMap: Record<string, { label: string }> = {
  administrador: { label: "Administrador" },
  gerente: { label: "Gerente" },
  avaliador: { label: "Avaliador" },
};

const UserProfileCard: React.FC<UserProfileCardProps> = ({
  user,
  variant = "list",
  onView,
  onAddToEvent,
  isEventOrganizer = false,
  to,
}) => {
  const isGrid = variant === "grid";
  const fallbackIconSize = isGrid ? 32 : 20;
  const profilePath = to ?? (user.username ? profileViewPath(user.username) : undefined);
  const cardActions = useUserCardActions(user);

  const roleKey = (user.role ?? "").toString().toLowerCase();
  const roleInfo = roleMap[roleKey] ?? { label: user.role ?? "Membro" };

  const handleSelect = (value: UserCardAction) => {
    if (value === "view" && user.username) {
      onView?.(user.id, user.username);
    } else if (value === "add_to_event") {
      onAddToEvent?.(user);
    }
  };

  return (
    <article
      className={clsx(styles.card, styles[variant])}
      aria-label={`Perfil de ${user.name}`}
    >
      {/* Stretch link: cobre o card inteiro, z-index 0 */}
      {profilePath && (
        <Link
          to={profilePath}
          className={styles.stretchLink}
          aria-label={`Ver perfil de ${user.name}`}
        />
      )}

      <div
        className={clsx(styles.avatarContainer, styles[variant], {
          [styles.avatarOrganizer]: isEventOrganizer,
        })}
      >
        {user.avatar ? (
          <img
            src={user.avatar}
            alt={`${user.name} avatar`}
            className={styles.avatarImage}
            loading="lazy"
          />
        ) : (
          <div className={styles.avatarFallback}>
            <FaUser size={fallbackIconSize} color="#94a3b8" />
          </div>
        )}
      </div>

      <div className={styles.cardBody}>
        <div className={styles.center}>
          <span className={styles.name} title={user.name}>
            {user.name}
          </span>

          {user.username && (
            <span className={styles.username}>@{user.username}</span>
          )}

          {!!user.recentEvents?.length && (
            <span className={styles.meta}>
              {user.recentEvents.slice(0, 2).map((e) => e.name).join(" · ")}
            </span>
          )}

          <div className={styles.badgeRow}>
            {isEventOrganizer ? (
              <>
                <RoleBadge
                  role={roleInfo.label}
                  variant="small"
                  appearance="outlined"
                />
                <RoleBadge
                  forceRole="Organizador"
                  isOrganizer
                  variant="small"
                  appearance="filled"
                />
              </>
            ) : (
              <RoleBadge
                role={roleInfo.label}
                variant="small"
                appearance="outlined"
              />
            )}
          </div>
        </div>

        <div className={styles.actionsSlot}>
          <ActionDropdown<UserCardAction>
            iconOnly
            showChevron={false}
            buttonVariant="ghost"
            buttonScheme="neutral"
            actions={cardActions}
            onSelect={handleSelect}
            ariaLabel="Ações de usuário"
          />
        </div>
      </div>
    </article>
  );
};

export default UserProfileCard;
