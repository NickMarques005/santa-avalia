import React from "react";
import clsx from "clsx";
import styles from "./MemberCardForEventCreation.module.scss";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { MemberCardForEventCreationProps } from "./types";
import { userCanBeEventOrganizer } from "@/shared/utils/permissions/eventOrganizerPermissions";
import { FaUserMinus, FaUserPlus } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown/ActionDropdown";

type MemberAction = "assign-organizer" | "unassign-organizer" | "remove";

const roleClass = (userRole?: UserRole, isOrganizerFlag?: boolean) => {
  const role = (userRole || "gerente").toString().toLowerCase();
  if (isOrganizerFlag) return styles.roleOrganizador;
  if (role === "administrador") return styles.roleAdministrador;
  if (role === "avaliador") return styles.roleAvaliador;
  return styles.roleGerente;
};

const MemberCardForEventCreation: React.FC<MemberCardForEventCreationProps> = ({
  user,
  removable = false,
  onRemove,
  onAssignAsOrganizer,
  onUnassignAsOrganizer,
  showRole = true,
  isOrganizer = false,
  className,
  allowAssign = true,
  allowUnassign = false,
  currentUserId,
  organizerCount = 0,
  style,
}) => {
  const initials = React.useMemo(() => {
    if (!user?.name) return "U";
    const parts = user.name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }, [user?.name]);

  const isCurrentUser = !!currentUserId && currentUserId === user.id;
  const effectiveRemovable = removable && !isCurrentUser;
  const canTargetBeOrganizer = userCanBeEventOrganizer(user);
  const disableMenu = isOrganizer && organizerCount <= 1;

  const menuActions = React.useMemo<
    ActionDropdownOption<MemberAction>[]
  >(() => {
    const items: ActionDropdownOption<MemberAction>[] = [];

    if (allowAssign && onAssignAsOrganizer && canTargetBeOrganizer) {
      items.push({
        label: "Tornar organizador do evento",
        value: "assign-organizer",
        icon: FaUserPlus,
      });
    }

    if (allowUnassign && onUnassignAsOrganizer) {
      items.push({
        label: "Remover organizador",
        value: "unassign-organizer",
        icon: FaUserMinus,
        hasBottomDivider: effectiveRemovable && !!onRemove,
      });
    }

    if (effectiveRemovable && onRemove) {
      items.push({
        label: "Remover membro",
        value: "remove",
        icon: IoMdClose,
        variant: "danger",
      });
    }

    return items;
  }, [
    allowAssign,
    allowUnassign,
    canTargetBeOrganizer,
    effectiveRemovable,
    onAssignAsOrganizer,
    onRemove,
    onUnassignAsOrganizer,
  ]);

  const handleMenuSelect = (value: MemberAction) => {
    if (value === "assign-organizer") onAssignAsOrganizer?.(user.id);
    if (value === "unassign-organizer") onUnassignAsOrganizer?.(user.id);
    if (value === "remove") onRemove?.(user.id);
  };

  return (
    <div
      className={clsx(styles.card, className)}
      style={style}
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
              <span className={styles.initials}>{initials}</span>
            </div>
          )}
        </div>

        <div className={styles.text}>
          <div className={styles.name} title={user.name}>
            {isCurrentUser ? "Você" : user.name}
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
            {(user.role || "Participante").toString()}
          </span>
        </div>
      )}

      {menuActions.length > 0 && (
        <div className={styles.actions}>
          <ActionDropdown<MemberAction>
            actions={menuActions}
            onSelect={handleMenuSelect}
            disabled={disableMenu}
            ariaLabel="Mais opções"
            showChevron={false}
            dropdownMaxWidth={240}
          />
        </div>
      )}
    </div>
  );
};

export default React.memo(MemberCardForEventCreation);
