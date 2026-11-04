import React, { useMemo, useRef, useState } from "react";
import clsx from "clsx";
import styles from "./ResponseFileUploadField.module.scss";
import { ResponseFileUploadFieldProps } from "./types";
import { useResponseAttachments } from "@/app/contexts/local/response-form/ResponseAttachmentsContext";
import {
  describeAllowedTypes,
  getAttachmentRejection,
  resolveAllowedAttachmentTypes,
  resolveAttachmentMaxFiles,
  resolveAttachmentMaxMB,
} from "@/features/form-engine/helpers/fileAttachment.helpers";
import { formatFileSize } from "@/shared/utils/file/fileValidation";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import { LuDownload, LuExternalLink, LuFileText, LuImage, LuLoaderCircle, LuUpload, LuX } from "react-icons/lu";

const ResponseFileUploadField: React.FC<ResponseFileUploadFieldProps> = ({
  questionId,
  config,
  value,
  onChange,
  readOnly = false,
  className,
  themeColor = "blue",
}) => {
  const attachments = useResponseAttachments();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploadingNames, setUploadingNames] = useState<string[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const allowedTypes = useMemo(() => resolveAllowedAttachmentTypes(config.fileConfig?.allowedTypes), [config.fileConfig?.allowedTypes]);
  const maxMB = resolveAttachmentMaxMB(config.fileConfig?.maxSizeMB);
  const maxFiles = resolveAttachmentMaxFiles(config.fileConfig?.maxFiles);

  // A resposta guarda só ids; o resto (nome, tamanho, tipo) vem do registro de anexos da avaliação.
  const ids = useMemo(() => (Array.isArray(value) ? (value as string[]) : []), [value]);
  const idsRef = useRef(ids);
  idsRef.current = ids;

  const files = useMemo(
    () => ids.flatMap((id) => attachments?.attachments.find((item) => item.id === id && item.questionId === questionId) ?? []),
    [ids, attachments?.attachments, questionId],
  );

  const slotsLeft = maxFiles - ids.length - uploadingNames.length;
  const canAdd = !readOnly && !!attachments && slotsLeft > 0;
  const themeHex = getThemeColor(themeColor);

  const handleFiles = async (picked: File[]) => {
    if (!attachments || picked.length === 0) return;
    const problems: string[] = [];
    const accepted: File[] = [];
    for (const file of picked) {
      const rejection = getAttachmentRejection(file, allowedTypes, maxMB);
      if (rejection) problems.push(rejection);
      else if (accepted.length < slotsLeft) accepted.push(file);
      else problems.push(`"${file.name}": limite de ${maxFiles} arquivo(s) atingido.`);
    }
    setErrors(problems);
    if (accepted.length === 0) return;

    setUploadingNames((current) => [...current, ...accepted.map((file) => file.name)]);
    await Promise.all(
      accepted.map(async (file) => {
        try {
          const attachment = await attachments.upload(questionId, file);
          idsRef.current = [...idsRef.current, attachment.id];
          onChange?.(idsRef.current);
        } catch (err) {
          setErrors((current) => [...current, `"${file.name}": ${err instanceof Error ? err.message : "falha no envio."}`]);
        } finally {
          setUploadingNames((current) => {
            const index = current.indexOf(file.name);
            return index < 0 ? current : current.filter((_, i) => i !== index);
          });
        }
      }),
    );
  };

  const handleRemove = async (attachmentId: string) => {
    if (!attachments) return;
    try {
      await attachments.remove(attachmentId);
      idsRef.current = idsRef.current.filter((id) => id !== attachmentId);
      onChange?.(idsRef.current);
      setErrors([]);
    } catch (err) {
      setErrors([err instanceof Error ? err.message : "Não foi possível remover o arquivo."]);
    }
  };

  const handleOpen = async (attachmentId: string) => {
    const attachment = files.find((item) => item.id === attachmentId);
    if (!attachment || !attachments) return;
    try {
      await attachments.open(attachment);
    } catch (err) {
      setErrors([err instanceof Error ? err.message : "Não foi possível abrir o arquivo."]);
    }
  };

  if (!attachments && !readOnly) {
    return (
      <div className={clsx(styles.wrapper, className)}>
        <p className={styles.notice}>O envio de arquivos fica disponível quando a avaliação é respondida.</p>
      </div>
    );
  }

  return (
    <div className={clsx(styles.wrapper, className)} style={{ "--theme-color": themeHex } as React.CSSProperties}>
      {canAdd && (
        <div
          className={clsx(styles.dropzone, isDragging && styles.dragging)}
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            void handleFiles(Array.from(event.dataTransfer.files));
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") inputRef.current?.click();
          }}
        >
          <LuUpload size={28} color={isDragging ? themeHex : "#9aa0a6"} />
          <span className={styles.dropText}>{isDragging ? "Solte os arquivos aqui" : "Clique ou arraste arquivos aqui"}</span>
          <span className={styles.hint}>
            {describeAllowedTypes(allowedTypes)} · até {maxMB} MB cada · {Math.max(slotsLeft, 0)} de {maxFiles} restante(s)
          </span>
          <input
            ref={inputRef}
            type="file"
            hidden
            multiple={maxFiles > 1}
            accept={allowedTypes.join(",")}
            onChange={(event) => {
              void handleFiles(Array.from(event.target.files ?? []));
              event.target.value = "";
            }}
          />
        </div>
      )}

      {(files.length > 0 || uploadingNames.length > 0) && (
        <ul className={styles.list}>
          {files.map((file) => {
            const Icon = file.mimeType.startsWith("image/") ? LuImage : LuFileText;
            const isImage = file.mimeType.startsWith("image/");
            return (
              <li key={file.id} className={styles.item}>
                <Icon size={20} color={themeHex} />
                <span className={styles.name} title={file.name}>
                  {file.name}
                </span>
                <span className={styles.size}>{formatFileSize(file.size)}</span>
                <button type="button" className={styles.iconBtn} onClick={() => void handleOpen(file.id)} aria-label={isImage ? "Abrir imagem" : "Baixar arquivo"}>
                  {isImage ? <LuExternalLink size={16} /> : <LuDownload size={16} />}
                </button>
                {!readOnly && (
                  <button type="button" className={styles.iconBtn} onClick={() => void handleRemove(file.id)} aria-label="Remover arquivo">
                    <LuX size={16} />
                  </button>
                )}
              </li>
            );
          })}
          {uploadingNames.map((name, index) => (
            <li key={`uploading-${name}-${index}`} className={clsx(styles.item, styles.uploading)}>
              <LuLoaderCircle size={20} className={styles.spin} />
              <span className={styles.name}>{name}</span>
              <span className={styles.size}>Enviando…</span>
            </li>
          ))}
        </ul>
      )}

      {readOnly && files.length === 0 && <p className={styles.notice}>Nenhum arquivo enviado.</p>}

      {errors.length > 0 && (
        <ul className={styles.errors} role="alert">
          {errors.map((message, index) => (
            <li key={index}>{message}</li>
          ))}
        </ul>
      )}

      {!readOnly && (
        <p className={styles.thirdParty}>Os arquivos enviados ficam disponíveis apenas para a organização do evento.</p>
      )}
    </div>
  );
};

export default ResponseFileUploadField;
