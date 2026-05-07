import React from "react";
import clsx from "clsx";
import styles from "./CompactHorizontalReportCard.module.scss";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { CompactHorizontalReportCardProps } from "./types";
import { MuiMenuOption } from "@/shared/mui/components/menu/MuiMenuDropdown/types";
import MuiMenuDropdown from "@/shared/mui/components/menu/MuiMenuDropdown";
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
  const lastRun = report.lastRunAt
    ? `Executado ${formatRelativeTimeFromNow(report.lastRunAt)}`
    : "Nunca executado";
  const menuOptions: MuiMenuOption[] = [];
  if (onView) {
    menuOptions.push({
      label: "Visualizar",
      icon: <FaEye color="currentColor" />,
      onClick: onView,
    });
  }
  if (onDownload) {
    menuOptions.push({
      label: "Baixar",
      icon: <FaDownload color="currentColor" />,
      onClick: onDownload,
    });
  }
  if (onEdit) {
    menuOptions.push({
      label: "Editar",
      icon: <FaPencil color="currentColor" />,
      onClick: onEdit,
    });
  }
  if (onDelete) {
    menuOptions.push({
      label: "Excluir",
      icon: <FaTrash color="currentColor" />,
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
          <MuiMenuDropdown options={menuOptions} />
        </div>
      )}
    </div>
  );
};

export default CompactHorizontalReportCard;
