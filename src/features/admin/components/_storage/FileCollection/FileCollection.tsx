import React from "react";
import clsx from "clsx";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import { formatBytes, formatShortDate } from "@/features/admin/helpers/formatOps";
import type { StorageListItem } from "@/features/admin/types/adminOperations.types";
import { displayKey } from "@/features/admin/helpers/fileDisplay";
import { FileKindBadge, FileStatusBadge } from "@/features/admin/components/_storage/FileBadges/FileBadges";
import FileThumb from "@/features/admin/components/_storage/FileThumb/FileThumb";
import styles from "./FileCollection.module.scss";

interface FileCollectionProps {
  files: StorageListItem[];
  view: RenderViewType;
  selected: ReadonlyMap<string, StorageListItem>;
  allSelected: boolean;
  onToggle: (file: StorageListItem) => void;
  onTogglePage: () => void;
  renderActions: (file: StorageListItem) => React.ReactNode;
  isBusy: boolean;
  // Com `onActivate`, clicar no arquivo o destaca (a aba Navegar abre o painel de detalhes).
  activeKey?: string;
  onActivate?: (file: StorageListItem) => void;
}

interface ActivatorProps {
  file: StorageListItem;
  className: string;
  onActivate?: (file: StorageListItem) => void;
  children: React.ReactNode;
}

// Região clicável do arquivo (botão quando há `onActivate`, senão um bloco comum).
const Activator: React.FC<ActivatorProps> = ({ file, className, onActivate, children }) =>
  onActivate ? (
    <button type="button" className={clsx(className, styles.activator)} onClick={() => onActivate(file)}>
      {children}
    </button>
  ) : (
    <div className={className}>{children}</div>
  );

// Lista ou grade de arquivos com seleção em lote; compartilhada pela tabela da Visão geral e pela aba Navegar.
const FileCollection: React.FC<FileCollectionProps> = ({ files, view, selected, allSelected, onToggle, onTogglePage, renderActions, isBusy, activeKey, onActivate }) => {
  if (view === "grid") {
    return (
      <>
        <label className={styles.selectPage}>
          <DefaultCheckbox checked={allSelected} onChange={onTogglePage} ariaLabel="Selecionar todos desta página" />
          Selecionar todos desta página
        </label>
        <div className={clsx(styles.grid, isBusy && styles.busy)} aria-busy={isBusy}>
          {files.map((file) => (
            <article key={file.key} className={clsx(styles.tile, (selected.has(file.key) || activeKey === file.key) && styles.highlight)}>
              <div className={styles.tileTop}>
                <DefaultCheckbox checked={selected.has(file.key)} onChange={() => onToggle(file)} ariaLabel={`Selecionar ${file.name}`} />
                {renderActions(file)}
              </div>
              <Activator file={file} className={styles.tileBody} onActivate={onActivate}>
                <FileThumb file={file} className={styles.tileThumb} large />
                <span className={styles.fileText}>
                  <strong title={file.label ?? undefined}>{file.label ?? file.groupLabel}</strong>
                  <small title={file.key}>{file.name}</small>
                </span>
                <span className={styles.tileMeta}>
                  <span>
                    {formatBytes(file.sizeBytes)} · {formatShortDate(file.lastModified)}
                  </span>
                  <FileStatusBadge inUse={file.inUse} />
                </span>
              </Activator>
            </article>
          ))}
        </div>
      </>
    );
  }

  return (
    <div className={clsx(styles.table, isBusy && styles.busy)} aria-busy={isBusy}>
      <div className={clsx(styles.row, styles.head)}>
        <DefaultCheckbox checked={allSelected} onChange={onTogglePage} ariaLabel="Selecionar todos desta página" />
        <span>Arquivo</span>
        <span className={styles.path}>Caminho completo</span>
        <span className={styles.num}>Tamanho</span>
        <span className={styles.date}>Data</span>
        <span>Status</span>
        <span className={styles.kind}>Tipo</span>
        <span className={styles.actionsHead}>Ações</span>
      </div>

      {files.map((file) => (
        <div key={file.key} className={clsx(styles.row, (selected.has(file.key) || activeKey === file.key) && styles.highlight)}>
          <DefaultCheckbox checked={selected.has(file.key)} onChange={() => onToggle(file)} ariaLabel={`Selecionar ${file.name}`} />
          <Activator file={file} className={styles.fileCell} onActivate={onActivate}>
            <FileThumb file={file} />
            <span className={styles.fileText}>
              <strong title={file.label ?? undefined}>{file.label ?? file.groupLabel}</strong>
              <small>{file.name}</small>
              <small className={styles.mobileMeta}>
                {formatBytes(file.sizeBytes)} · {formatShortDate(file.lastModified)}
              </small>
            </span>
          </Activator>
          <span className={clsx(styles.path, styles.ellipsis)} title={file.key}>
            /{displayKey(file.key)}
          </span>
          <span className={styles.num}>{formatBytes(file.sizeBytes)}</span>
          <span className={styles.date}>{formatShortDate(file.lastModified)}</span>
          <span className={styles.status}>
            <FileStatusBadge inUse={file.inUse} />
          </span>
          <span className={styles.kind}>
            <FileKindBadge kind={file.kind} />
          </span>
          <div className={styles.actions}>{renderActions(file)}</div>
        </div>
      ))}
    </div>
  );
};

export default FileCollection;
