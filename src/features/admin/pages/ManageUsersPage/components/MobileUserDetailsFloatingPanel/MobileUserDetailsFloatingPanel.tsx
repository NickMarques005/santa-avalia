import React from "react";
import {
  LuX,
  LuPencilLine,
  LuTrash2,
  LuMail,
  LuAtSign,
  LuCalendar,
  LuShieldCheck,
} from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import ProviderBadge from "@/shared/components/primitives/badge/ProviderBadge";
import Button from "@/shared/components/controls/toggle/button/Button";
import { ROLE_LABELS } from "@/shared/types/auth/userRole.types";
import { formatMessageTime } from "@/shared/utils/date/formatDate";
import styles from "./MobileUserDetailsFloatingPanel.module.scss";
import { MobileUserDetailsFloatingPanelProps } from "./types";
import clsx from "clsx";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";

const getStatusLabel = (status?: string) =>
  ({ active: "Ativo", inactive: "Inativo", pending: "Pendente" })[
    status ?? "active"
  ] ?? "Ativo";

const getStatusClass = (status?: string) =>
  ({
    active: styles.statusActive,
    inactive: styles.statusInactive,
    pending: styles.statusPending,
  })[status ?? "active"] ?? styles.statusActive;

const MobileUserDetailsFloatingPanel: React.FC<
  MobileUserDetailsFloatingPanelProps
> = ({ isOpen, onClose, user, onEdit, onDelete, deletingId, canDelete = true }) => {
  if (!user) return null;

  const isDeleting = deletingId === user.id;
  const avatarLetter = user.name?.charAt(0)?.toUpperCase() ?? "?";

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      hasOverlay
      overlayDismissible
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <h3 className={styles.headerTitle}>Detalhes do usuário</h3>
          <IconToggleButton
            icon={LuX}
            ariaLabel="Fechar"
            onClick={onClose}
            scheme={"neutral"}
            variant={"ghost"}
            iconSize={20}
          />
        </div>

        <div className={styles.identityCard}>
          <div className={styles.avatarWrap}>
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className={styles.avatar}
              />
            ) : (
              <div className={styles.avatarFallback}>{avatarLetter}</div>
            )}
          </div>
          <div className={styles.identityInfo}>
            <span className={styles.identityName}>{user.name ?? "—"}</span>
            <span
              className={clsx(styles.statusBadge, getStatusClass(user.status))}
            >
              {getStatusLabel(user.status)}
            </span>
          </div>
        </div>

        <div className={styles.detailsList}>
          <div className={styles.detailItem}>
            <LuAtSign size={16} className={styles.detailIcon} />
            <span className={styles.detailLabel}>Username</span>
            <span className={styles.detailValue}>@{user.username ?? "—"}</span>
          </div>
          <div className={styles.detailItem}>
            <LuMail size={16} className={styles.detailIcon} />
            <span className={styles.detailLabel}>Email</span>
            <span className={styles.detailValue} title={user.email}>
              {user.email ?? "—"}
            </span>
          </div>
          <div className={styles.detailItem}>
            <LuCalendar size={16} className={styles.detailIcon} />
            <span className={styles.detailLabel}>Criado em</span>
            <span className={styles.detailValue}>
              {user.createdAt ? formatMessageTime(user.createdAt) : "—"}
            </span>
          </div>
          {user.providers && user.providers.length > 0 && (
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Provedores</span>
              <div className={styles.providers}>
                {user.providers.map((p) => (
                  <ProviderBadge key={p} provider={p} size="md" />
                ))}
              </div>
            </div>
          )}
          <div className={styles.detailItem}>
            <LuShieldCheck size={16} className={styles.detailIcon} />
            <span className={styles.detailLabel}>Cargo</span>
            <span className={styles.detailValue}>
              {ROLE_LABELS[user.role as keyof typeof ROLE_LABELS] ??
                user.role ??
                "—"}
            </span>
          </div>
        </div>

        <div className={styles.actions}>
          <Button
            type="button"
            variant="outline"
            scheme="neutral"
            size="md"
            radius="pill"
            leftIcon={LuPencilLine}
            disabled={isDeleting}
            onClick={() => {
              onEdit(user);
              onClose();
            }}
          >
            Editar
          </Button>
          {canDelete && (
            <Button
              type="button"
              variant="filled"
              scheme="danger"
              size="md"
              radius="pill"
              leftIcon={LuTrash2}
              loading={isDeleting}
              loadingText="Removendo..."
              onClick={() => {
                onDelete(user);
                onClose();
              }}
            >
              Remover
            </Button>
          )}
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default MobileUserDetailsFloatingPanel;
