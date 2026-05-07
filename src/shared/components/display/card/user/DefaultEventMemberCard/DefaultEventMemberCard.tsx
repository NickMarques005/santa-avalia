import React from "react";
import clsx from "clsx";
import styles from "./DefaultEventMemberCard.module.scss";
import { UserRole } from "@/shared/types/auth/userRole.types";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { DefaultEventMemberCardProps } from "./types";
import { FaEllipsisVertical, FaStar, FaUser } from "react-icons/fa6";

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

  // Menu state
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const menuOpen = Boolean(anchorEl);
  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  const handleViewProfile = () => {
    handleMenuClose();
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
        <IconButton
          aria-label="Mais opções"
          aria-controls={menuOpen ? `member-menu-${user.id}` : undefined}
          aria-haspopup="true"
          aria-expanded={menuOpen ? "true" : undefined}
          onClick={handleMenuOpen}
          size="small"
        >
          <FaEllipsisVertical size={18} color="#666" />
        </IconButton>

        <Menu
          id={`member-menu-${user.id}`}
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
          <MenuItem onClick={handleViewProfile}>
            <ListItemIcon>
              <FaUser size={16} color="currentColor" />
            </ListItemIcon>
            <ListItemText>Ver Perfil</ListItemText>
          </MenuItem>
        </Menu>
      </div>
    </div>
  );
};

export default React.memo(DefaultEventMemberCard);
