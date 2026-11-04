import React from "react";
import clsx from "clsx";
import styles from "./CompactHorizontalReportCard.module.scss";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { CompactHorizontalReportCardProps } from "./types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import {
  FaChartSimple,
  FaDownload,
  FaEye,
  FaPencil,
  FaTrash,
} from "react-icons/fa6";

const CompactHorizontalReportCard: React.FC<
  CompactHorizontalReportCardProps
> = ({ report, className, onClick, onView, onEdit, onDelete, onDownload }) => {
  const lastRun = report.updatedAt
    ? `Atualizado ${formatRelativeTimeFromNow(report.updatedAt)}`
    : "—";
  const menuOptions: ActionDropdownOption[] = [];
  if (onView) {
    menuOptions.push({
      value: "view",
      label: "Visualizar",
      icon: FaEye,
      onClick: onView,
    });
  }
  if (onDownload) {
    menuOptions.push({
      value: "download",
      label: "Baixar",
      icon: FaDownload,
      onClick: onDownload,
    });
  }
  if (onEdit) {
    menuOptions.push({
      value: "edit",
      label: "Editar",
      icon: FaPencil,
      onClick: onEdit,
    });
  }
  if (onDelete) {
    menuOptions.push({
      value: "delete",
      label: "Excluir",
      icon: FaTrash,
      onClick: onDelete,
      variant: "danger",
    });
  }
  return (
    <div className={clsx(styles.card, className)} onClick={onClick}>
      <div className={styles.leftSection}>
        <div className={styles.iconContainer}>
          <FaChartSimple size={26} color="#ffffff" />
        </div>

        <div className={styles.content}>
          <div className={styles.titleContainer}>
            <h3 className={styles.title} title={report.title}>
              {report.title}
            </h3>
            <div className={styles.badges}>
              {report.format && (
                <TextBadge
                  text={report.format.toUpperCase()}
                  className={styles.formatBadge}
                />
              )}
            </div>
          </div>
          <p className={styles.description}>
            {report.description ?? "Sem descrição"}
          </p>
          <div className={styles.timeInfo}>{lastRun}</div>
        </div>
      </div>

      {menuOptions.length > 0 && (
        <div className={styles.rightSection}>
          <ActionDropdown
              iconOnly
              buttonVariant="ghost"
              buttonScheme="neutral"
              buttonSize="sm"
              radius="circle"
              showChevron={false}
              actions={menuOptions}
              ariaLabel="Menu de opções"
            />
        </div>
      )}
    </div>
  );
};

export default CompactHorizontalReportCard;
