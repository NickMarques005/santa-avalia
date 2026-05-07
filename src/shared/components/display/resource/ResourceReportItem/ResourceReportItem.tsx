import React from "react";
import { CompactReportView } from "@/shared/types/features/report/report.types";
import styles from "../ResourceItem.module.scss";
import { FaFile, FaFileCsv, FaFileExcel, FaFilePdf } from "react-icons/fa6";
import { IconType } from "react-icons";

interface ResourceReportItemProps {
  report: CompactReportView;
  onClick?: () => void;
}

const ResourceReportItem: React.FC<ResourceReportItemProps> = ({ report, onClick }) => {
  const getFormatIcon = (format?: string): IconType => {
  switch (format) {
    case "pdf":  return FaFilePdf;
    case "xlsx": return FaFileExcel;
    case "csv":  return FaFileCsv;
    default:     return FaFile;
  }
};

  const getFormatColor = (format?: string) => {
    switch (format) {
      case "pdf": return "#ef4444";
      case "xlsx": return "#22c55e";
      case "csv": return "#3b82f6";
      default: return "#6b7280";
    }
  };

  const getFormatBackground = (format?: string) => {
     switch (format) {
      case "pdf": return "#fef2f2";
      case "xlsx": return "#f2fef2ff";
      case "csv": return "#f2f6feff";
      default: return "#fcfcfcff";
    }
  }

  const Icon = getFormatIcon(report.format);

  return (
    <div className={styles.resourceItem} onClick={onClick}>
      <div className={styles.iconContainer} style={{ backgroundColor: getFormatBackground(report.format) }}>
        <Icon size={16} color={getFormatColor(report.format)} />
      </div>
      <div className={styles.itemInfo}>
        <div className={styles.itemName}>{report.title}</div>
        {report.format && (
          <div className={styles.formatBadge}>{report.format.toUpperCase()}</div>
        )}
      </div>
    </div>
  );
};

export default ResourceReportItem;