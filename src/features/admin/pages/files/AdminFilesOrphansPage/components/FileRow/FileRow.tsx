import React from "react";
import { formatBytes, formatDateTime } from "@/features/admin/helpers/formatOps";
import type { StorageFileItem } from "@/features/admin/types/adminOperations.types";
import styles from "./FileRow.module.scss";

interface FileRowProps {
  file: StorageFileItem;
  onOpen: (file: StorageFileItem) => void;
  onDelete?: (file: StorageFileItem) => void;
  selected?: boolean;
  onToggleSelect?: (file: StorageFileItem) => void;
  // Mostra a pasta de origem em vez de só o nome (listas planas: maiores arquivos, órfãos).
  showPath?: boolean;
}

const extensionOf = (name: string) => name.split(".").pop()?.slice(0, 4) ?? "";

const FileRow: React.FC<FileRowProps> = ({ file, onOpen, onDelete, selected = false, onToggleSelect, showPath = false }) => (
  <div className={styles.fileRow}>
    {onToggleSelect ? (
      <input type="checkbox" checked={selected} onChange={() => onToggleSelect(file)} aria-label={`Selecionar ${file.name}`} />
    ) : (
      <span />
    )}
    {file.thumbnailUrl ? (
      <img className={styles.thumb} src={file.thumbnailUrl} alt="" loading="lazy" />
    ) : (
      <div className={styles.thumb}>{extensionOf(file.name)}</div>
    )}
    <div style={{ minWidth: 0 }}>
      <div className={styles.ellipsis} title={file.key}>
        {showPath ? file.key.replace(/^santaavalia\//, "") : file.name}
      </div>
      <small className={styles.fileRowSub}>
        {formatBytes(file.sizeBytes)} · {formatDateTime(file.lastModified)}
      </small>
    </div>
    <span className={styles.fileRowMeta}>{formatBytes(file.sizeBytes)}</span>
    <span className={styles.fileRowMeta}>{formatDateTime(file.lastModified)}</span>
    <div className={styles.fileActions}>
      <button type="button" className={styles.button} onClick={() => onOpen(file)}>
        Abrir
      </button>
      {onDelete && (
        <button type="button" className={`${styles.button} ${styles.buttonDanger}`} onClick={() => onDelete(file)}>
          Apagar
        </button>
      )}
    </div>
  </div>
);

export default FileRow;
