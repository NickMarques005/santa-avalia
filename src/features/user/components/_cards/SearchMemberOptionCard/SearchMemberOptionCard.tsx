import React from "react";
import clsx from "clsx";
import styles from "./SearchMemberOptionCard.module.scss";
import { ROLE_LABELS_SHORT, UserRole } from "@/shared/types/auth/userRole.types";
import { SearchMemberOptionCardProps } from "./types";
import { FaUser } from "react-icons/fa6";
import { LuPlus } from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";

const roleClassFrom = (role?: UserRole) => {
  const r = (role || "gerente").toString().toLowerCase();
  if (r === "administrador") return styles.roleAdministrador;
  if (r === "avaliador") return styles.roleAvaliador;
  return styles.roleGerente;
};

// Email é dado sensível — não deve aparecer em cards de busca/seleção de
// membros (privacidade). O userRole já identifica o resultado o suficiente
// pra escolha, sem precisar de um segundo dado pessoal do usuário buscado.
const roleLabelFrom = (role?: UserRole) =>
  ROLE_LABELS_SHORT[(role || "gerente") as keyof typeof ROLE_LABELS_SHORT];

const SearchMemberOptionCard: React.FC<SearchMemberOptionCardProps> = ({
  user,
  onAdd,
  excluded,
  selectionMode = false,
  selected = false,
  compact = false,
}) => {
  const isInert = !selectionMode && excluded;

  return (
    <div
      className={clsx(
        styles.optionInner,
        compact && styles.compact,
        isInert && styles.optionInertCard,
      )}
      role="button"
      tabIndex={isInert ? -1 : 0}
      aria-pressed={selectionMode ? selected : undefined}
      onClick={(e) => {
        // Impede que o clique borbulhe até um <li> ancestral (ex.: opção do
        // MuiAutoCompleteInput em AddMembersSection), evitando disparar a
        // seleção duas vezes para o mesmo clique.
        e.stopPropagation();
        if (isInert) return;
        onAdd?.(user);
      }}
      onKeyDown={(e) => {
        if (isInert) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onAdd?.(user);
        }
      }}
    >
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
              <FaUser size={compact ? 12 : 16} color="currentColor" />
            </div>
          )}
        </div>

        <div className={styles.optText}>
          <div className={styles.optName}>{user.name}</div>
          <div className={styles.optMeta}>
            {user.username ? `@${user.username}` : ""}
            {user.username ? " • " : ""}
            {roleLabelFrom(user.role)}
          </div>
        </div>
      </div>

      <div
        className={styles.optAction}
        onClick={(e) => e.stopPropagation()}
      >
        {selectionMode ? (
          <DefaultCheckbox
            checked={selected}
            onChange={() => onAdd?.(user)}
            ariaLabel={selected ? `Remover ${user.name} da seleção` : `Selecionar ${user.name}`}
            size={compact ? 16 : 20}
            color="#e81a1a"
          />
        ) : (
          <IconToggleButton
            icon={LuPlus}
            iconSize={compact ? 13 : 16}
            ariaLabel={excluded ? "Já adicionado" : `Adicionar ${user.name}`}
            title={excluded ? "Já adicionado" : "Adicionar membro"}
            variant="glass"
            scheme="primary"
            size={compact ? "xxs" : "xs"}
            disabled={excluded}
            onClick={() => onAdd?.(user)}
          />
        )}
      </div>
    </div>
  );
};

export default React.memo(SearchMemberOptionCard);
