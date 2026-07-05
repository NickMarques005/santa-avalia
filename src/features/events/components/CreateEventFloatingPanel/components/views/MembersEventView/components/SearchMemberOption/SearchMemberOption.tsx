import React from "react";
import clsx from "clsx";
import styles from "./SearchMemberOption.module.scss";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { SearchMemberOptionProps } from "./types";
import { FaUser } from "react-icons/fa6";
import { LuPlus } from "react-icons/lu";

const roleClassFrom = (role?: UserRole) => {
  const r = (role || "gerente").toString().toLowerCase();
  if (r === "administrador") return styles.roleAdministrador;
  if (r === "avaliador") return styles.roleAvaliador;
  return styles.roleGerente;
};

const SearchMemberOption: React.FC<SearchMemberOptionProps> = ({
  user,
  onAdd,
  excluded,
}) => {
  return (
    <div className={styles.optionInner}>
      <div className={styles.optLeft}>
        <div className={clsx(styles.optAvatar, roleClassFrom(user.role))}>
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={`${user.name} avatar`}
              className={styles.avatarImg}
            />
          ) : (
            <div className={styles.avatarFallback}>
              <FaUser size={16} color="currentColor" />
            </div>
          )}
        </div>

        <div className={styles.optText}>
          <div className={styles.optName}>{user.name}</div>
          <div className={styles.optMeta}>
            {user.username ? `@${user.username}` : ""}
            {user.email
              ? user.username
                ? ` • ${user.email}`
                : user.email
              : ""}
          </div>
        </div>
      </div>

      <div className={styles.optAction}>
        <button
          type="button"
          className={styles.addBtn}
          onMouseDown={(e) => {
            e.preventDefault();
            if (!excluded) onAdd?.(user);
          }}
          disabled={excluded}
          aria-disabled={excluded}
          title={excluded ? "Já adicionado" : "Adicionar membro"}
        >
          <LuPlus size={18} color={excluded ? "#bbb" : "#666"} />
        </button>
      </div>
    </div>
  );
};

export default React.memo(SearchMemberOption);
