import React from "react";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import { formatBytes, formatDateTime } from "@/features/admin/helpers/formatOps";
import type { StorageFileItem } from "@/features/admin/types/adminOperations.types";
import { displayKey } from "@/features/admin/helpers/fileDisplay";
import FileActionsMenu from "@/features/admin/components/_storage/FileActionsMenu/FileActionsMenu";
import { FileStatusBadge } from "@/features/admin/components/_storage/FileBadges/FileBadges";
import FileThumb from "@/features/admin/components/_storage/FileThumb/FileThumb";
import styles from "./LargestFilesCard.module.scss";

interface LargestFilesCardProps {
  files: StorageFileItem[];
  // Chaves sem uso; `null` enquanto a varredura de órfãos não terminou (o selo some em vez de chutar).
  unusedKeys: Set<string> | null;
  onOpenFile: (file: StorageFileItem) => void;
  onDownloadFiles: (files: StorageFileItem[]) => void;
  onDeleteFiles: (files: StorageFileItem[]) => void;
}

const LargestFilesCard: React.FC<LargestFilesCardProps> = ({ files, unusedKeys, onOpenFile, onDownloadFiles, onDeleteFiles }) => (
  <div className={styles.frame}>
    <DashboardCardSection header={{ title: "Maiores arquivos" }} className={styles.card} stretchContent>
    <ul className={styles.list}>
      {files.map((file) => (
        <li key={file.key} className={styles.row}>
          <FileThumb file={file} />
          <div className={styles.info}>
            <span className={styles.path} title={file.key}>
              {displayKey(file.key)}
            </span>
            <small className={styles.meta}>
              {formatBytes(file.sizeBytes)} · {formatDateTime(file.lastModified)}
            </small>
          </div>
          <span className={styles.status}>{unusedKeys && <FileStatusBadge inUse={!unusedKeys.has(file.key)} />}</span>
          <div className={styles.menu}>
            <FileActionsMenu file={file} onOpen={onOpenFile} onDownload={onDownloadFiles} onDelete={onDeleteFiles} />
          </div>
        </li>
      ))}
    </ul>
    </DashboardCardSection>
  </div>
);

export default LargestFilesCard;
