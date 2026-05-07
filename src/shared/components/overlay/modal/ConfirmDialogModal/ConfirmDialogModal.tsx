import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import { FiX } from "react-icons/fi";
import BaseModal from "../BaseModal/BaseModal";
import { ConfirmDialogModalProps, IconProps } from "./types";
import modalStyles from "@shared-styles/components/modal/_modalBaseStyles.module.scss";
import clsx from "clsx";

const ConfirmDialogModal: React.FC<ConfirmDialogModalProps> = ({
  titleMessage = "Confirmação",
  description = "Tem certeza que deseja continuar?",
  cancelText = "Cancelar",
  confirmText = "Confirmar",
  danger = true,
  onCancel,
  onConfirm,
  icon,
  iconSize = 36,
  iconColor,
  size = "sm",
  isLoading = false,
}) => {
  const renderIcon = () => {
    if (!icon) return null;

    if (React.isValidElement<IconProps>(icon)) {
      const element = icon as React.ReactElement<IconProps>;
      return React.cloneElement<IconProps>(element, {
        ...element.props,
        size: iconSize,
        color: iconColor ?? element.props?.color,
      });
    }

    return icon as React.ReactNode;
  };

  return (
    <BaseModal size={size} borderRadius="lg" padding={0}>
      <div className={modalStyles.header}>
        <h3 className={modalStyles.title}>{titleMessage}</h3>
        <button
          onClick={onCancel}
          className={modalStyles.closeButton}
          aria-label="Fechar"
          disabled={isLoading}
        >
          <FiX size={20} />
        </button>
      </div>

      <div className={modalStyles.content}>
        {icon && <div className={clsx(modalStyles.iconWrapper, danger && modalStyles.customDanger)}>{renderIcon()}</div>}

        <p className={modalStyles.message}>{description}</p>

        <div className={modalStyles.actions}>
          <Button
            onClick={onCancel}
            disabled={isLoading}
            size="md"
            radius="pill"
            scheme={"neutral"}
            variant={"outline"}
          >
            {cancelText}
          </Button>
          <Button
            onClick={onConfirm}
            disabled={isLoading}
            loading={isLoading}
            size="md"
            radius="pill"
            scheme={danger ? "danger" : "primary"}
            variant={danger ? "outline" : "filled"}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </BaseModal>
  );
};

export default ConfirmDialogModal;
