import React from "react";
import { LuDownload, LuTrash2 } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import type { StorageFileItem } from "@/features/admin/types/adminOperations.types";
import styles from "./FileSelectionBar.module.scss";

interface FileSelectionBarProps {
  files: StorageFileItem[];
  onDownload: (files: StorageFileItem[]) => void;
  onDelete: (files: StorageFileItem[]) => void;
}

// Barra "N selecionado(s) · Baixar · Apagar"; some quando nada está selecionado.
const FileSelectionBar: React.FC<FileSelectionBarProps> = ({ files, onDownload, onDelete }) => {
  if (files.length === 0) return null;

  return (
    <div className={styles.bar}>
      <span className={styles.count}>
        {files.length} selecionado{files.length > 1 ? "s" : ""}
      </span>
      <Button variant="outline" scheme="neutral" size="sm" radius="rounded" leftIcon={LuDownload} onClick={() => onDownload(files)}>
        Baixar
      </Button>
      <Button variant="outline" scheme="danger" size="sm" radius="rounded" leftIcon={LuTrash2} onClick={() => onDelete(files)}>
        Apagar
      </Button>
    </div>
  );
};

export default FileSelectionBar;
