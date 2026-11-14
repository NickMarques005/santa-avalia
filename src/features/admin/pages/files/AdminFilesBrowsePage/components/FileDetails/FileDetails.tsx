import React from "react";
import {
  LuCheck,
  LuClock,
  LuCopy,
  LuExternalLink,
  LuFileType,
  LuHardDrive,
  LuLink2,
  LuRuler,
  LuTrash2,
} from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";
import {
  formatBytes,
  formatDateTime,
} from "@/features/admin/helpers/formatOps";
import {
  useStorageFileUsages,
  useStorageImageSize,
} from "@/features/admin/services/operations/adminStorage.api";
import type {
  StorageFileItem,
  StorageListItem,
} from "@/features/admin/types/adminOperations.types";
import { displayKey, extensionOf } from "@/features/admin/helpers/fileDisplay";
import { FileStatusBadge } from "@/features/admin/components/_storage/FileBadges/FileBadges";
import FileThumb from "@/features/admin/components/_storage/FileThumb/FileThumb";
import styles from "./FileDetails.module.scss";

interface FileDetailsProps {
  file: StorageListItem;
}

// Informações do arquivo aberto: prévia, status, caminho e ficha técnica.
// Resolução e "Usado em" são buscados só para este arquivo, ao abrir.
const FileDetails: React.FC<FileDetailsProps> = ({ file }) => {
  const { copied, copy } = useCopyToClipboard();
  const usages = useStorageFileUsages(file.key);
  const imageSize = useStorageImageSize(file.key, file.isImage);
  const path = `/${displayKey(file.key)}`;

  return (
    <div className={styles.details}>
      <FileThumb file={file} className={styles.preview} large />

      <div className={styles.heading}>
        <h3 className={styles.name}>{file.label ?? file.name}</h3>
        <FileStatusBadge inUse={file.inUse} />
      </div>

      <div className={styles.path}>
        <span className={styles.pathText} title={path}>
          {path}
        </span>
        <button
          type="button"
          className={styles.copy}
          onClick={() => void copy(path)}
          aria-label="Copiar caminho"
        >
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
            <LuFileType size={16} aria-hidden /> Formato
          </dt>
          <dd>{extensionOf(file.name).toUpperCase() || "—"}</dd>
        </div>
        {file.isImage && (
          <div className={styles.fact}>
            <dt>
              <LuRuler size={16} aria-hidden /> Resolução
            </dt>
            <dd>
              {imageSize.isLoading && (
                <span className={styles.muted}>Verificando…</span>
              )}
              {imageSize.isError && (
                <span className={styles.muted}>Não foi possível ler.</span>
              )}
              {imageSize.data &&
                `${imageSize.data.width} × ${imageSize.data.height} px`}
            </dd>
          </div>
        )}
        <div className={styles.fact}>
          <dt>
            <LuClock size={16} aria-hidden /> Enviado em
          </dt>
          <dd>{formatDateTime(file.lastModified)}</dd>
        </div>
        <div className={styles.fact}>
          <dt>
            <LuLink2 size={16} aria-hidden /> Usado em
          </dt>
          <dd>
            {usages.isLoading && (
              <span className={styles.muted}>Verificando…</span>
            )}
            {usages.isError && (
              <span className={styles.muted}>Não foi possível verificar.</span>
            )}
            {usages.data &&
              (usages.data.total === 0 ? (
                <span className={styles.muted}>Nenhum lugar</span>
              ) : (
                <>
                  {usages.data.places.map((place) => (
                    <span
                      key={`${place.type}:${place.id}`}
                      className={styles.place}
                    >
                      <strong>{place.name ?? "Sem nome"}</strong>
                      <small>{place.typeLabel}</small>
                    </span>
                  ))}
                  {usages.data.total > usages.data.places.length && (
                    <span className={styles.muted}>
                      e mais {usages.data.total - usages.data.places.length}
                    </span>
                  )}
                </>
              ))}
          </dd>
        </div>
      </dl>
    </div>
  );
};

interface FileDetailsActionsProps {
  file: StorageFileItem;
  onOpen: (file: StorageFileItem) => void;
  onDelete: (files: StorageFileItem[]) => void;
}

// Ações do arquivo aberto. Ficam separadas do corpo para irem no rodapé fixo do painel/bottom sheet.
export const FileDetailsActions: React.FC<FileDetailsActionsProps> = ({
  file,
  onOpen,
  onDelete,
}) => (
  <div className={styles.actions}>
    <Button
      variant="filled"
      scheme="admin"
      size="md"
      radius="rounded"
      leftIcon={LuExternalLink}
      onClick={() => onOpen(file)}
    >
      Abrir
    </Button>
    <Button
      variant="outline"
      scheme="danger"
      size="md"
      radius="rounded"
      leftIcon={LuTrash2}
      onClick={() => onDelete([file])}
    >
      Apagar
    </Button>
  </div>
);

export default FileDetails;
