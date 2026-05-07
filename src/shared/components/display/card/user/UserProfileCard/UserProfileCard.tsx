import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import styles from "./UserProfileCard.module.scss";
import { UserProfileCardProps } from "./types";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import RoleBadge from "@/shared/components/primitives/badge/RoleBadge";
import { FaEllipsisVertical, FaUser } from "react-icons/fa6";

const roleMap: Record<
  string,
  {
    label: string;
    cls: string;
  }
> = {
  administrador: {
    label: "Administrador",
    cls: "roleAdmin",
  },
  gerente: {
    label: "Gerente",
    cls: "roleGerente",
  },
  avaliador: {
    label: "Avaliador",
    cls: "roleAvaliador",
  },
};

const UserProfileCard: React.FC<
  UserProfileCardProps & {
    isEventOrganizer?: boolean;
  }
> = ({
  user,
  variant = "list",
  onView,
  onAddToEvent,
  isEventOrganizer = false,
}) => {
  const isGrid = variant === "grid";
  const fallbackIconSize = isGrid ? 30 : 18;
  const avatarAlt = `${user.name} avatar`;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);
  const justClosedRef = useRef(false);

  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    justClosedRef.current = true;
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = window.setTimeout(() => {
      justClosedRef.current = false;
      closeTimeoutRef.current = null;
    }, 200);
  };

  const handleViewProfile = (ev?: React.MouseEvent<HTMLElement>) => {
    ev?.stopPropagation();
    handleMenuClose();
    if (!user.username) return console.error("Username não encontrado");
    onView?.(user.id, user.username);
  };

  const handleAddToEvent = (ev?: React.MouseEvent<HTMLElement>) => {
    ev?.stopPropagation();
    handleMenuClose();
    onAddToEvent?.(user.id);
  };

  const handleCardClick = () => {
    if (justClosedRef.current || !user?.username) return;
    onView?.(user.id, user.username);
  };

  const roleKey = (user.role || "").toString().toLowerCase();
  const roleInfo = roleMap[roleKey] ?? {
    label: user.role ?? "Membro",
    cls: "roleDefault",
  };

  return (
    <article
      className={clsx(styles.card, styles[variant])}
      role="article"
      aria-label={`Perfil ${user.name}`}
      onClick={handleCardClick}
    >
      <div
        className={clsx(styles.avatarContainer, styles[variant], {
          [styles.avatarOrganizer]: isEventOrganizer,
        })}
      >
        {user.avatar ? (
          <img
            src={user.avatar}
            alt={avatarAlt}
            className={styles.avatarImage}
            loading="lazy"
          />
        ) : (
          <div className={styles.avatarFallback}>
            <FaUser size={fallbackIconSize} color="#666666" />
          </div>
        )}
      </div>

      <div className={styles.center}>
        <div className={styles.name} title={user.name}>
          {user.name}
        </div>

        {user.username && (
          <div className={styles.username}>@{user.username}</div>
        )}

        {user.recentEvents && user.recentEvents.length > 0 && (
          <div className={styles.meta}>
            {user.recentEvents.slice(0, 2).join(" • ")}
          </div>
        )}
      </div>

      <div className={styles.secondaryBox}>
        {/* If organizer: primary badge forced to "Organizador" and a small secondary showing real role */}
        {isEventOrganizer ? (
          <div className={styles.organizerWrapper}>
            <RoleBadge
              className={styles.customLabelBadge}
              role={roleInfo.label}
              variant="small"
              appearance="outlined"
            />
            <RoleBadge
              forceRole="Organizador"
              isOrganizer
              variant={variant === "grid" ? "grid" : "list"}
              appearance="filled"
            />
          </div>
        ) : (
          <RoleBadge
            role={roleInfo.label}
            variant={variant === "grid" ? "grid" : "list"}
            appearance="outlined"
          />
        )}

        <IconButton
          aria-label="Ações de usuário"
          onClick={(e) => {
            e.stopPropagation();
            handleMenuOpen(e);
          }}
          size="small"
        >
          <FaEllipsisVertical size={18} color={"#666"} />
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={() => handleMenuClose()}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          slotProps={{
            list: {
              onClick: (e: React.MouseEvent) => e.stopPropagation(),
            },
          }}
        >
          <MenuItem
            onClick={(e) => {
              e.stopPropagation();
              handleViewProfile(e);
            }}
          >
            Ver Perfil
          </MenuItem>

          <MenuItem
            onClick={(e) => {
              e.stopPropagation();
              handleAddToEvent(e);
            }}
          >
            Adicionar a Evento
          </MenuItem>

          <MenuItem
            onClick={(e) => {
              e.stopPropagation();
              handleMenuClose();
            }}
          >
            Enviar Mensagem
          </MenuItem>
        </Menu>
      </div>
    </article>
  );
};

export default UserProfileCard;
