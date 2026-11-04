import React from "react";
import { LuCheck, LuClock, LuCopy, LuExternalLink, LuHardDrive, LuLink2, LuTrash2 } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";
import { formatBytes, formatDateTime } from "@/features/admin/helpers/formatOps";
import { useStorageFileUsages } from "@/features/admin/services/operations/adminStorage.api";
import type { StorageFileItem, StorageListItem } from "@/features/admin/types/adminOperations.types";
import { displayKey } from "../../helpers/fileDisplay";
import { FileStatusBadge } from "../overview/FileBadges";
import FileThumb from "../overview/FileThumb";
import styles from "./FileDetails.module.scss";

interface FileDetailsProps {
  file: StorageListItem;
  onOpen: (file: StorageFileItem) => void;
  onDelete: (files: StorageFileItem[]) => void;
}

// Corpo do painel "Detalhes do arquivo" (cartão lateral no desktop, bottom sheet nas telas menores).
const FileDetails: React.FC<FileDetailsProps> = ({ file, onOpen, onDelete }) => {
  const { copied, copy } = useCopyToClipboard();
  const usages = useStorageFileUsages(file.key);
  const path = `/${displayKey(file.key)}`;

  return (
    <div className={styles.details}>
      <FileThumb file={file} className={styles.preview} large />

      <div className={styles.heading}>
        <h3 className={styles.name}>{file.name}</h3>
        <FileStatusBadge inUse={file.inUse} />
      </div>

      <div className={styles.path}>
        <span className={styles.pathText} title={path}>
          {path}
        </span>
        <button type="button" className={styles.copy} onClick={() => void copy(path)} aria-label="Copiar caminho">
          {copied ? <LuCheck size={15} /> : <LuCopy size={15} />}
        </button>
      </div>

      <dl className={styles.facts}>
        <div className={styles.fact}>
          <dt>
            <LuHardDrive size={16} aria-hidden /> Tamanho
          </dt>
          <dd>{formatBytes(file.sizeBytes)}</dd>
        </div>
        <div className={styles.fact}>
          <dt>
            <LuClock size={16} aria-hidden /> Enviado em
          </dt>
          <dd>{formatDateTime(file.lastModified)}</dd>
        </div>
        <div className={styles.fact}>
          <dt>
            <LuLink2 size={16} aria-hidden /> Onde é usado
          </dt>
          <dd>
            {usages.isLoading && <span className={styles.muted}>Verificando…</span>}
            {usages.isError && <span className={styles.muted}>Não foi possível verificar.</span>}
            {usages.data && usages.data.total === 0 && <span className={styles.muted}>Nenhum registro usa este arquivo.</span>}
            {usages.data?.items.map((usage, index) => (
              <span key={index} className={styles.usage}>
                {usage.source} · {usage.title}
              </span>
            ))}
            {usages.data && usages.data.total > usages.data.items.length && <span className={styles.muted}>+{usages.data.total - usages.data.items.length} registro(s)</span>}
          </dd>
        </div>
      </dl>

      <div className={styles.actions}>
        <Button variant="filled" scheme="admin" size="md" radius="rounded" leftIcon={LuExternalLink} onClick={() => onOpen(file)}>
          Abrir
        </Button>
        <Button variant="outline" scheme="danger" size="md" radius="rounded" leftIcon={LuTrash2} onClick={() => onDelete([file])}>
          Apagar
        </Button>
      </div>
    </div>
  );
};

export default FileDetails;
