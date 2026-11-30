import React from "react";
import clsx from "clsx";
import { LuCircleAlert, LuCircleCheck, LuFileText, LuX } from "react-icons/lu";
import GenericProgressBar from "../GenericProgressBar/GenericProgressBar";
import { formatFileSize } from "@/shared/utils/file/fileValidation";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import styles from "./FileProgressCard.module.scss";

export type FileProgressStatus = "loading" | "done" | "error";

export interface FileProgressCardProps {
  name: string;
  /** Em bytes. */
  size?: number;
  /** 0–100; usado no estado `loading`. */
  progress?: number;
  status: FileProgressStatus;
  /** Texto ao lado da barra (ex.: "Lendo…", motivo do erro). Padrão: o percentual. */
  message?: React.ReactNode;
  /** Ação do canto (trocar, tentar de novo); sem ela aparece o X de `onRemove`. */
  action?: React.ReactNode;
  onRemove?: () => void;
  removeLabel?: string;
  className?: string;
}

const COLORS: Record<FileProgressStatus, string> = { loading: "#c42a3c", done: "#2f8a55", error: "#d0661a" };

/** Card de um arquivo escolhido: ícone por estado, nome, tamanho e barra de progresso. */
const FileProgressCard: React.FC<FileProgressCardProps> = ({
  name,
  size,
  progress = 0,
  status,
  message,
  action,
  onRemove,
  removeLabel = "Remover arquivo",
  className,
}) => {
  const value = status === "loading" ? progress : 100;
  const StatusIcon = status === "done" ? LuCircleCheck : status === "error" ? LuCircleAlert : null;

  return (
    <div className={clsx(styles.card, styles[status], className)} aria-live="polite">
      <IconTile icon={LuFileText} size={46} className={styles.iconTile} />

      <div className={styles.body}>
        <div className={styles.top}>
          <div className={styles.info}>
            <span className={styles.name} title={name}>
              {name}
            </span>
            {size !== undefined && <span className={styles.size}>{formatFileSize(size)}</span>}
          </div>
          {action ??
            (onRemove && (
              <button type="button" className={styles.remove} onClick={onRemove} aria-label={removeLabel}>
                <LuX />
              </button>
            ))}
        </div>

        <div className={styles.progressRow}>
          <GenericProgressBar progress={value} height={6} color={COLORS[status]} className={styles.bar} />
          <span className={styles.status}>
            {StatusIcon && <StatusIcon aria-hidden />}
            {message ?? `${Math.round(value)}%`}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FileProgressCard;
