import React from "react";
import clsx from "clsx";
import styles from "./DefaultEventMemberCard.module.scss";
import { UserRole } from "@/shared/types/auth/userRole.types";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { DefaultEventMemberCardProps } from "./types";
import { FaStar } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa";

// Fora do componente para não recriar a cada render
const memberActions: ActionDropdownOption[] = [
  { label: "Ver Perfil", value: "view", icon: FaRegUser },
];

const DefaultEventMemberCard: React.FC<DefaultEventMemberCardProps> = ({
  user,
  isOrganizer = false,
  onViewProfile,
  showRole = true,
  className,
}) => {
  const roleClass = (userRole?: UserRole, isOrganizerFlag?: boolean) => {
    if (isOrganizerFlag) return styles.roleOrganizador;
    const role = (userRole || "gerente").toString().toLowerCase();
    if (role === "administrador") return styles.roleAdministrador;
    if (role === "avaliador") return styles.roleAvaliador;
    return styles.roleGerente;
  };

  const nameInitials = React.useMemo(() => {
    if (!user?.name) return "U";
    const parts = user.name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }, [user?.name]);

  const handleViewProfile = () => {
    onViewProfile?.(user.id);
  };

  return (
    <div
      className={clsx(styles.card, className)}
      role="listitem"
      aria-label={`Membro ${user?.name ?? "Usuário"}`}
    >
      <div className={styles.left}>
        <div
          className={clsx(styles.avatarWrap, roleClass(user.role, isOrganizer))}
        >
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={`${user.name} avatar`}
              className={styles.avatarImg}
            />
          ) : (
            <div className={styles.avatarFallback}>
              <span className={styles.nameInitials}>{nameInitials}</span>
            </div>
          )}
        </div>

        <div className={styles.text}>
          <div className={styles.name} title={user.name}>
            {user.name}
            {isOrganizer && (
              <span className={styles.organizerBadge}>
                <FaStar size={12} color="#fbbf24" />
              </span>
            )}
          </div>
          {user.email && (
            <div className={styles.desc} title={user.email}>
              {user.email}
            </div>
          )}
        </div>
      </div>

      {showRole && (
        <div className={styles.meta}>
          <span className={styles.role}>
            {isOrganizer
              ? "Organizador"
              : (user.role || "Participante").toString()}
          </span>
        </div>
      )}

      {/* Menu de ações */}
      <div className={styles.actions}>
        <ActionDropdown
          iconOnly
          showChevron={false}
          buttonVariant="ghost"
          buttonScheme="neutral"
          buttonSize="sm"
          radius="circle"
          actions={memberActions}
          onSelect={handleViewProfile}
          ariaLabel="Mais opções"
        />
      </div>
    </div>
  );
};

export default React.memo(DefaultEventMemberCard);
