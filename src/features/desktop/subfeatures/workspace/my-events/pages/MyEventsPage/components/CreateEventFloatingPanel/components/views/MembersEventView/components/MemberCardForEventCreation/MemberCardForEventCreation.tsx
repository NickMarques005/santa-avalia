// src/features/events/components/MemberCardForEventCreation.tsx
import React from "react";
import clsx from "clsx";
import styles from "./MemberCardForEventCreation.module.scss";
import { UserRole } from "@/shared/types/auth/userRole.types";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { MemberCardForEventCreationProps } from "./types";
import { userCanBeEventOrganizer } from "@/shared/utils/permissions/eventOrganizerPermissions";
import { FaEllipsisVertical, FaUserMinus, FaUserPlus } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";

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
}) => {
  const roleClass = (userRole?: UserRole, isOrganizerFlag?: boolean) => {
    const role = (userRole || "gerente").toString().toLowerCase();
    if (isOrganizerFlag) return styles.roleOrganizador;
    if (role === "administrador") return styles.roleAdministrador;
    if (role === "avaliador") return styles.roleAvaliador;
    return styles.roleGerente;
  };

  const initials = React.useMemo(() => {
    if (!user?.name) return "U";
    const parts = user.name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }, [user?.name]);

  // Menu (MUI) state
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const menuOpen = Boolean(anchorEl);
  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) =>
    setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleAssign = () => {
    handleMenuClose();
    onAssignAsOrganizer?.(user.id);
  };

  const handleUnassign = () => {
    handleMenuClose();
    onUnassignAsOrganizer?.(user.id);
  };

  const handleRemove = () => {
    handleMenuClose();
    onRemove?.(user.id);
  };

  // decide se o targetUser pode ser Organizer
  const canTargetBeOrganizer = userCanBeEventOrganizer(user);

  // se o card representa o current user, não é removível
  const isCurrentUser = !!currentUserId && currentUserId === user.id;
  const effectiveRemovable = removable && !isCurrentUser;

  // desabilita botão de menu quando esse usuário é Organizer e é o único Organizer
  const disableMenuButtonBecauseSingleOrganizer =
    isOrganizer && organizerCount <= 1;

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

      {/* ações: botão 3-pontos que abre menu */}
      <div
        className={styles.actions}
        aria-hidden={disableMenuButtonBecauseSingleOrganizer}
      >
        <IconButton
          aria-label="Mais opções"
          aria-controls={
            menuOpen ? `member-actions-${user.username}` : undefined
          }
          aria-haspopup="true"
          aria-expanded={menuOpen ? "true" : undefined}
          onClick={handleMenuOpen}
          size="small"
          disabled={disableMenuButtonBecauseSingleOrganizer}
          className={
            disableMenuButtonBecauseSingleOrganizer
              ? styles.disabled
              : undefined
          }
        >
          <FaEllipsisVertical size={18} color={"#666"} />
        </IconButton>

        <Menu
          id={`member-actions-${user.id}`}
          anchorEl={anchorEl}
          open={menuOpen}
          onClose={handleMenuClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          {allowAssign && onAssignAsOrganizer && canTargetBeOrganizer && (
            <MenuItem onClick={handleAssign}>
              <ListItemIcon>
                <FaUserPlus size={16} color="currentColor" />
              </ListItemIcon>
              <ListItemText>Tornar organizador do evento</ListItemText>
            </MenuItem>
          )}

          {allowUnassign && onUnassignAsOrganizer && (
            <MenuItem onClick={handleUnassign}>
              <ListItemIcon>
                <FaUserMinus size={16} color="currentColor" />
              </ListItemIcon>
              <ListItemText>Remover organizador</ListItemText>
            </MenuItem>
          )}

          {effectiveRemovable && onRemove && (
            <MenuItem onClick={handleRemove}>
              <ListItemIcon>
                <IoMdClose size={16} color="currentColor" />
              </ListItemIcon>
              <ListItemText>Remover membro</ListItemText>
            </MenuItem>
          )}
        </Menu>
      </div>
    </div>
  );
};

export default React.memo(MemberCardForEventCreation);
