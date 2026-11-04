import React from "react";
import { formatBytes, formatDateTime } from "@/features/admin/helpers/formatOps";
import type { StorageFileItem } from "@/features/admin/types/adminOperations.types";
import { displayKey } from "../../helpers/fileDisplay";
import FileActionsMenu from "./FileActionsMenu";
import { FileStatusBadge } from "./FileBadges";
import FileThumb from "./FileThumb";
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
  <section className={styles.card}>
    <h2 className={styles.title}>Maiores arquivos</h2>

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
  </section>
);

export default LargestFilesCard;
