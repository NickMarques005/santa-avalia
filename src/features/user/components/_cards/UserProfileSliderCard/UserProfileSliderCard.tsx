import React, { useCallback, useEffect, useRef } from "react";
import clsx from "clsx";
import styles from "./UserProfileSliderCard.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import {
  useUserCardActions,
  type UserCardAction,
} from "@/features/user/hooks/useUserCardActions";
import RoleBadge from "@/shared/components/primitives/badge/RoleBadge";
import { UserProfileSliderCardProps } from "./types";
import { FaUser } from "react-icons/fa6";
import { FiCalendar } from "react-icons/fi";

const roleMap: Record<string, {
  label: string;
  cls: string;
}> = {
  administrador: {
    label: "Administrador",
    cls: "roleAdmin"
  },
  gerente: {
    label: "Gerente",
    cls: "roleGerente"
  },
  avaliador: {
    label: "Avaliador",
    cls: "roleAvaliador"
  }
};
const UserProfileSliderCard: React.FC<UserProfileSliderCardProps> = ({
  user,
  onView,
  onAddToEvent,
  isEventOrganizer = false
}) => {
  const cardActions = useUserCardActions(user);
  const justClosedRef = useRef(false);
  const closeTimeoutRef = useRef<number | null>(null);
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);
  // O clique que fecha o menu (fora dele) pode cair no card; ignora por um instante.
  const handleMenuOpenChange = useCallback((open: boolean) => {
    if (open) return;
    justClosedRef.current = true;
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = window.setTimeout(() => {
      justClosedRef.current = false;
      closeTimeoutRef.current = null;
    }, 200);
  }, []);
  const handleSelect = (action: UserCardAction) => {
    if (action === "view") onView?.(user.id, user.username);
    else if (action === "add_to_event") onAddToEvent?.(user);
  };
  const handleCardClick = () => {
    if (justClosedRef.current) return;
    onView?.(user.id, user.username);
  };
  const roleKey = (user.role || "").toString().toLowerCase();
  const roleInfo = roleMap[roleKey] ?? {
    label: user.role ?? "Membro",
    cls: "roleDefault"
  };
  const avatarAlt = `${user.name} avatar`;
  return <article className={styles.sliderCard} role="article" aria-label={`Perfil ${user.name}`} onClick={handleCardClick}>
      <div className={clsx(styles.avatarContainer, {
      [styles.avatarOrganizer]: isEventOrganizer
    })}>
        {user.avatar ? <img src={user.avatar} alt={avatarAlt} className={styles.avatarImage} loading="lazy" /> : <div className={styles.avatarFallback}>
            <FaUser size={48} color="#999" />
          </div>}
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.textInfo}>
            <div className={styles.name} title={user.name}>
              {user.name}
            </div>
            {user.username && <div className={styles.username}>@{user.username}</div>}
          </div>

          <ActionDropdown<UserCardAction> iconOnly showChevron={false} buttonVariant="ghost" buttonScheme="neutral" buttonSize="sm" radius="circle" toggleDropdownClassName={styles.menuButton} actions={cardActions} onSelect={handleSelect} onOpenChange={handleMenuOpenChange} ariaLabel="Ações de usuário" />
        </div>

        {user.recentEvents && user.recentEvents.length > 0 && <div className={styles.recentEvents}>
            <FiCalendar size={14} color="#999" />
            <span>{user.recentEvents[0].name}</span>
          </div>}

        <div className={styles.footer}>
          {isEventOrganizer ? <div className={styles.organizerWrapper}>
              <RoleBadge className={styles.customLabelBadge} role={roleInfo.label} variant="small" appearance="outlined" />
              <RoleBadge forceRole="Organizador" isOrganizer variant="small" appearance="filled" />
            </div> : <RoleBadge role={roleInfo.label} variant="small" appearance="outlined" />}
        </div>
      </div>

    </article>;
};
export default UserProfileSliderCard;