import React from "react";
import { LuTrash2, LuExternalLink } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ProviderBadge from "@/shared/components/primitives/badge/ProviderBadge";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import { profileViewPath } from "@/shared/constants/paths/main/profilePaths";
import {
  getAvatarColor,
  getAvatarTextColor,
  USER_STATUS_CONFIG,
} from "@/shared/constants/component/user-status.map.labels";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { AppUser } from "@/features/user/types/user.types";
import { ROLE_LABELS_SHORT } from "@/shared/types/auth/userRole.types";
import styles from "./AdminUserTableCard.module.scss";
import { getInitials } from "@/shared/utils/string/getInitials";

type UserAction = "view" | "delete";

const userActions: ActionDropdownOption<UserAction>[] = [
  {
    label: "Ver detalhes",
    value: "view",
    icon: LuExternalLink,
    variant: "default",
  },
  {
    label: "Mover p/ lixeira",
    value: "delete",
    icon: LuTrash2,
    variant: "danger",
  },
];

interface AdminUserTableCardProps {
  user: AppUser;
  onAction: (value: UserAction, user: AppUser) => void;
}

const AdminUserTableCard: React.FC<AdminUserTableCardProps> = ({
  user,
  onAction,
}) => {
  const statusCfg = USER_STATUS_CONFIG[user.status ?? "active"];
  const initials = getInitials(user.name);
  const avatarBg = getAvatarColor(user.name);
  const avatarFg = getAvatarTextColor(user.name);

  return (
    <div className={styles.row}>
      <CardLink
        to={profileViewPath(user.username)}
        linkLabel={`Ver perfil de ${user.name}`}
        className={styles.rowLink}
      >
        <div className={styles.content}>
          {/* Usuário */}
          <div className={`${styles.col} ${styles.colUser}`}>
            <div
              className={styles.avatar}
              style={{ background: avatarBg, color: avatarFg }}
            >
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className={styles.avatarImg}
                />
              ) : (
                <span>{initials}</span>
              )}
            </div>
            <div className={styles.userInfo}>
              <span className={styles.userName}>{user.name}</span>
              <span className={styles.userUsername}>@{user.username}</span>
            </div>
          </div>

          {/* Cargo */}
          <div className={`${styles.col} ${styles.colRole}`}>
            <span className={styles.rolePill}>
              {user.role ? ROLE_LABELS_SHORT[user.role] : "Colaborador"}
            </span>
          </div>

          {/* Provedores */}
          <div className={`${styles.col} ${styles.colProviders}`}>
            {(user.providers ?? []).length > 0 ? (
              (user.providers ?? []).map((p) => (
                <ProviderBadge
                  key={p}
                  provider={p}
                  showLabel={false}
                  iconSize={18}
                  variant="plain"
                />
              ))
            ) : (
              <span className={styles.empty}>—</span>
            )}
          </div>

          {/* Status */}
          <div className={`${styles.col} ${styles.colStatus}`}>
            <span
              className={styles.statusBadge}
              style={{
                color: statusCfg.color,
                background: statusCfg.bg,
                borderColor: statusCfg.border,
              }}
            >
              <span
                className={styles.statusDot}
                style={{ background: statusCfg.color }}
              />
              {statusCfg.label}
            </span>
          </div>
        </div>
      </CardLink>

      {/* Actions fora do CardLink */}
      <div className={`${styles.col} ${styles.colActions}`}>
        <ActionDropdown
          actions={userActions}
          onSelect={(value) => onAction(value, user)}
          iconSize={18}
          ariaLabel={`Ações de ${user.name}`}
          dropdownMaxWidth={170}
        />
      </div>
    </div>
  );
};

export default AdminUserTableCard;
