import React, { useRef, useState } from "react";
import clsx from "clsx";
import { LuLoaderCircle, LuUpload, LuX } from "react-icons/lu";
import styles from "./VideoUploadZone.module.scss";
import type { VideoUploadPhase } from "@/shared/hooks/media/useVideoUpload";
import { VIDEO_ACCEPTED_TYPES, VIDEO_MAX_DURATION_SEC, VIDEO_MAX_MB } from "@/shared/types/media/video.types";
import { formatDuration } from "@/shared/utils/media/formatDuration";

interface VideoUploadZoneProps {
  phase: VideoUploadPhase;
  progress: number;
  error?: string | null;
  fileName?: string | null;
  onSelectFile: (file: File) => void;
  onCancel: () => void;
  disabled?: boolean;
  className?: string;
}

const PHASE_LABEL: Partial<Record<VideoUploadPhase, string>> = {
  validating: "Verificando o vídeo…",
  processing: "Processando o vídeo…",
};

/** Zona de seleção/arraste + estado do envio (progresso, cancelar, erro). Só apresentação: o fluxo é do `useVideoUpload`. */
const VideoUploadZone: React.FC<VideoUploadZoneProps> = ({ phase, progress, error, fileName, onSelectFile, onCancel, disabled = false, className }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const busy = phase === "validating" || phase === "uploading" || phase === "processing";

  const pick = (files: FileList | File[] | null) => {
    const file = files?.[0];
    if (file) onSelectFile(file);
  };

  if (busy) {
    return (
      <div className={clsx(styles.zone, styles.busy, className)} role="status">
        <LuLoaderCircle size={24} className={styles.spin} />
        <span className={styles.name}>{fileName}</span>
        <span className={styles.hint}>{phase === "uploading" ? `Enviando… ${progress}%` : PHASE_LABEL[phase]}</span>
        {phase === "uploading" && (
          <div className={styles.bar} aria-hidden>
            <div className={styles.barFill} style={{ width: `${progress}%` }} />
          </div>
        )}
        {phase !== "processing" && (
          <button type="button" className={styles.cancel} onClick={onCancel}>
            <LuX size={14} /> Cancelar
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={className}>
      <div
        className={clsx(styles.zone, isDragging && styles.dragging, disabled && styles.disabled)}
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(event) => {
          if (!disabled && (event.key === "Enter" || event.key === " ")) inputRef.current?.click();
        }}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          if (!disabled) pick(event.dataTransfer.files);
        }}
      >
        <LuUpload size={28} />
        <span className={styles.name}>{isDragging ? "Solte o vídeo aqui" : "Clique ou arraste um vídeo aqui"}</span>
        <span className={styles.hint}>
          MP4 ou MOV · até {formatDuration(VIDEO_MAX_DURATION_SEC)} min · até {VIDEO_MAX_MB} MB
        </span>
        <input
          ref={inputRef}
          type="file"
          hidden
          accept={VIDEO_ACCEPTED_TYPES.join(",")}
          onChange={(event) => {
            pick(event.target.files);
            event.target.value = "";
          }}
        />
      </div>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default VideoUploadZone;
