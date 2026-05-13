import React, { useState } from "react";
import BasePopover from "../BasePopover";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import styles from "./AwaitingApprovalPopover.module.scss";
import { FaUser, FaHourglassHalf } from "react-icons/fa6";
import { AppUserStatus } from "@/shared/types/user/user.types";
import { useSignOut } from "@/shared/hooks/auth/useSignOutHandler";
import clsx from "clsx";
import { useRequestAppAccessHandler } from "@/shared/hooks/auth/useRequestAppAccessHandler";
import Button from "@/shared/components/controls/toggle/button/Button";
import { MdLogout } from "react-icons/md";

interface AwaitingApprovalPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  name: string;
  email: string;
  avatarUri?: string;
  status: Extract<AppUserStatus, "awaiting_approval">;
  placement?: "bottom-end" | "bottom-start" | "bottom";
}

const STATUS_CONFIG = {
  awaiting_approval: {
    icon: FaHourglassHalf,
    label: "Aguardando Aprovação",
    colorClass: "awaiting",
    title: "Acesso pendente de aprovação",
    description:
      "Sua conta foi verificada, mas ainda aguarda a liberação de um administrador para acessar o sistema. Você pode reenviar uma solicitação de acesso.",
  }
} as const;

const AwaitingApprovalPopover: React.FC<AwaitingApprovalPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  name,
  email,
  avatarUri,
  status,
  placement = "bottom-end",
}) => {
  const config = STATUS_CONFIG[status];
  const StatusIcon = config.icon;

  const { requestAccess, isLoading } = useRequestAppAccessHandler();
  const { handleLogout } = useSignOut();

  const [requestState, setRequestState] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleRequestAccess = async () => {
    setRequestState("idle");
    const result = await requestAccess();
    setRequestState(result.success ? "success" : "error");
  };

  const handleLogoutClick = () => {
    onClose();
    handleLogout();
  };

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      className={styles.popoverContainer}
      placement={placement}
      maxWidth={380}
    >
      <div className={styles.header}>
        <div className={styles.info}>
          <span className={styles.name}>{name || "Usuário"}</span>
          <span className={styles.email}>{email || "email@dominio.com"}</span>
        </div>
        <div className={clsx(styles.iconContainer, styles[config.colorClass])}>
          {avatarUri ? (
            <img src={avatarUri} alt="Avatar" className={styles.avatar} />
          ) : (
            <FaUser size={20} />
          )}
        </div>
      </div>

      <div className={clsx(styles.statusBadge, styles[config.colorClass])}>
        <StatusIcon size={14} />
        <span>{config.label}</span>
      </div>

      <div className={styles.descriptionBlock}>
        <p className={styles.descriptionTitle}>{config.title}</p>
        <p className={styles.description}>{config.description}</p>
      </div>

      {status === "awaiting_approval" && (
        <div className={styles.actionBlock}>
          {requestState === "success" ? (
            <div className={styles.feedbackSuccess}>
              Solicitação enviada! Um administrador irá analisar em breve.
            </div>
          ) : (
            <>
              <Button
                variant="filled"
                scheme={"primary"}
                size="md"
                radius="rounded"
                width="100%"
                loading={isLoading}
                loadingText="Enviando solicitação..."
                onClick={handleRequestAccess}
              >
                Solicitar Acesso
              </Button>
              {requestState === "error" && (
                <p className={styles.feedbackError}>
                  Erro ao enviar solicitação. Tente novamente.
                </p>
              )}
            </>
          )}
        </div>
      )}

      <BaseDivider margin="0.5rem 0" />

      {/* Sair */}
      <button
        type="button"
        className={styles.logoutOption}
        onClick={handleLogoutClick}
        role="menuitem"
        aria-label="Sair da conta"
      >
        <span className={styles.logoutLabel}>
          <MdLogout size={22} color="currentColor" /> Sair da conta
          </span>
      </button>
    </BasePopover>
  );
};

export default AwaitingApprovalPopover;
