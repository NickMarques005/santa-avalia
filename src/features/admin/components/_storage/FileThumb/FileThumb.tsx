import React from "react";
import clsx from "clsx";
import type { StorageFileItem } from "@/features/admin/types/adminOperations.types";
import { extensionOf, extensionTone } from "@/features/admin/helpers/fileDisplay";
import styles from "./FileThumb.module.scss";

interface FileThumbProps {
  file: StorageFileItem;
  className?: string;
  // Tamanhos grandes (grade, painel de detalhes) pedem a versão ampliada: a miniatura de 96 px estoura e fica borrada.
  large?: boolean;
}

// Miniatura quando existe (imagem pública); senão a extensão do arquivo, com a cor do tipo.
const FileThumb: React.FC<FileThumbProps> = ({ file, className, large = false }) => {
  const src = (large && file.previewUrl) || file.thumbnailUrl;

  return src ? (
    <img className={clsx(styles.thumb, className)} src={src} alt="" loading="lazy" decoding="async" />
  ) : (
    <div className={clsx(styles.thumb, styles.extension, className)} data-tone={extensionTone(file.name)} aria-hidden>
      {extensionOf(file.name)}
    </div>
  );
};

export default FileThumb;
