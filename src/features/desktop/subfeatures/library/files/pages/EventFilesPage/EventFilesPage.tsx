import React, { useMemo, useState } from "react";
import styles from "./EventFilesPage.module.scss";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { AppFile } from "@/shared/types/features/file/file.types";
import { Folder } from "@/shared/types/features/file/folder.types";
import mockEventFiles from "@/shared/mocks/eventFilesMockData";
import { FaCloudUploadAlt, FaFilePdf, FaFileWord } from "react-icons/fa";
import { FaFile, FaFolder, FaFolderOpen, FaPlus } from "react-icons/fa6";

const gatherFolders = (files: AppFile[]): Folder[] => {
  const map = new Map<string | null, Folder>();
  // root
  map.set(null, {
    id: null,
    title: "Raiz",
    count: 0,
  });
  files.forEach((f) => {
    const fid = (f as any).folderId ?? null;
    if (!map.has(fid)) {
      map.set(fid, {
        id: fid,
        title:
          fid === "f-1"
            ? "Documentos Oficiais"
            : fid === "f-2"
              ? "Formulários & Rubricas"
              : fid === "f-3"
                ? "Material Admin"
                : `Pasta ${fid}`,
        count: 0,
      });
    }
    map.get(fid)!.count++;
    map.get(null)!.count++;
  });
  return Array.from(map.values());
};

const FileTile: React.FC<{
  file: AppFile;
}> = ({ file }) => {
  const ext = file.extension?.toUpperCase() ?? "—";
  return (
    <div className={styles.fileTile}>
      <div className={styles.tileHeader}>
        <div className={styles.tileIcon}>
          {file.extension === "pdf" ? (
            <FaFilePdf color="currentColor" />
          ) : file.extension === "docx" ? (
            <FaFileWord color="currentColor" />
          ) : (
            <FaFile color="currentColor" />
          )}
        </div>
        <TextBadge text={ext} className={styles.smallBadge} />
      </div>

      <div className={styles.tileBody}>
        <div className={styles.tileTitle}>{file.title ?? file.name}</div>
        <div className={styles.tileDesc}>{file.description ?? "—"}</div>
      </div>

      <div className={styles.tileFooter}>
        <span className={styles.tileMeta}>
          {Math.round((file.sizeKb || 0) / 1024)} MB
        </span>
        <span className={styles.tileDot}>•</span>
        <span className={styles.tileMeta}>
          {file.updatedAt ? new Date(file.updatedAt).toLocaleDateString() : ""}
        </span>
      </div>
    </div>
  );
};

const EventFilesPage: React.FC = () => {
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const files = mockEventFiles;
  const folders = useMemo(() => gatherFolders(files), [files]);

  const filtered = useMemo(() => {
    let list = files.slice();
    if (selectedFolderId !== null) {
      list = list.filter(
        (f) => ((f as any).folderId ?? null) === selectedFolderId,
      );
    }
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (f) =>
          (f.title ?? f.name).toLowerCase().includes(q) ||
          (f.tags || []).some((t) => t.toLowerCase().includes(q)),
      );
    }
    return list;
  }, [files, selectedFolderId, query]);

  return (
    <div className={styles.view}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <h2 className={styles.eventTitle}>
            Arquivos do Evento — Agosto 2025
          </h2>
          <div className={styles.eventMeta}>
            Organize documentos, templates e resultados por pasta
          </div>
        </div>

        <div className={styles.headerActions}>
          <button className={styles.linkBtn}>
            <FaPlus color="currentColor" /> Novo
          </button>
          <button className={styles.primaryBtn}>
            <FaCloudUploadAlt color="currentColor" /> Upload
          </button>
        </div>
      </div>

      {/* Folders bar */}
      <div className={styles.foldersBar}>
        {folders.map((f) => (
          <button
            key={String(f.id)}
            className={`${styles.folderChip} ${selectedFolderId === f.id ? styles.folderChipActive : ""}`}
            onClick={() => setSelectedFolderId(f.id)}
          >
            {f.id ? (
              <FaFolder color="currentColor" />
            ) : (
              <FaFolderOpen color="currentColor" />
            )}
            <span className={styles.folderTitle}>{f.title}</span>
            <span className={styles.folderCount}>{f.count}</span>
          </button>
        ))}
        <div
          style={{
            flex: 1,
          }}
        />
        <input
          className={styles.searchInput}
          placeholder="Buscar nos arquivos do evento..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <aside className={styles.leftCol}>
          <div className={styles.sideSection}>
            <h4>Pastas</h4>
            <ul className={styles.folderList}>
              {folders.map((f) => (
                <li
                  key={String(f.id)}
                  className={
                    selectedFolderId === f.id
                      ? styles.folderListItemActive
                      : styles.folderListItem
                  }
                  onClick={() => setSelectedFolderId(f.id)}
                >
                  {f.id ? (
                    <FaFolder color="currentColor" />
                  ) : (
                    <FaFolderOpen color="currentColor" />
                  )}
                  <span>{f.title}</span>
                  <span className={styles.count}>{f.count}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.sideSection}>
            <h4>Filtros rápidos</h4>
            <div className={styles.quickFilters}>
              <button className={styles.filterBtn}>PDF</button>
              <button className={styles.filterBtn}>DOCX</button>
              <button className={styles.filterBtn}>CSV</button>
            </div>
          </div>
        </aside>

        <main className={styles.mainCol}>
          <div className={styles.grid}>
            {filtered.map((f) => (
              <FileTile key={f.id} file={f} />
            ))}
            {filtered.length === 0 && (
              <div className={styles.empty}>Nenhum arquivo nesta pasta.</div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default EventFilesPage;
