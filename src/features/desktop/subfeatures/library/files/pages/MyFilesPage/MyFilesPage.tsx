import React, { useMemo, useState } from "react";
import styles from "./MyFilesPage.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { AppFile } from "@/shared/types/features/file/file.types";
import SearchButtonInputField from "@/shared/components/controls/input/SearchButtonInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import clsx from "clsx";
import mockMyFiles from "@/shared/mocks/myFilesMockData";
import { FaCloudUploadAlt, FaFilePdf, FaFileWord } from "react-icons/fa";
import {
  FaDownload,
  FaEllipsisVertical,
  FaEye,
  FaFile,
  FaFileExcel,
  FaSort,
} from "react-icons/fa6";

type SortOption = "recent" | "name" | "size" | "status";
const sortOptions = [
  {
    value: "recent",
    label: "Mais recentes",
  },
  {
    value: "name",
    label: "Nome (A → Z)",
  },
  {
    value: "size",
    label: "Tamanho",
  },
  {
    value: "status",
    label: "Status",
  },
];

const typeOptions = [
  {
    value: "all",
    label: "Todos",
  },
  {
    value: "pdf",
    label: "PDF",
  },
  {
    value: "docx",
    label: "Word",
  },
  {
    value: "csv",
    label: "CSV",
  },
  {
    value: "xlsx",
    label: "Excel",
  },
];

const FileCard: React.FC<{
  file: AppFile;
}> = ({ file }) => {
  const hasPreview = !!file.previewSnapshot || !!file.previewUrl;
  const updated = file.updatedAt ?? file.createdAt;
  return (
    <article className={styles.card} aria-roledescription="file-card">
      {/* Preview area -- ocupa 100% width e altura considerável */}
      <div className={styles.previewArea}>
        {hasPreview ? (
          file.previewUrl ? (
            <img
              className={styles.previewImage}
              src={file.previewUrl}
              alt={`Pré-visualização ${file.title ?? file.name}`}
            />
          ) : (
            <div className={styles.previewPlaceholder}>
              <div className={styles.previewLabel}>Pré-visualização</div>
              {/* opcional: pequenos detalhes abaixo */}
              <div className={styles.previewMeta}>
                {file.previewSnapshot
                  ? `${file.previewSnapshot.length} pontos`
                  : `${file.extension?.toUpperCase() ?? "—"}`}
              </div>
            </div>
          )
        ) : (
          <div className={styles.previewNo}>
            {file.extension === "pdf" ? (
              <FaFilePdf color="currentColor" />
            ) : file.extension === "docx" ? (
              <FaFileWord color="currentColor" />
            ) : file.extension === "xlsx" ? (
              <FaFileExcel color="currentColor" />
            ) : (
              <FaFile color="currentColor" />
            )}
            <div className={styles.previewNoLabel}>Sem pré-visualização</div>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className={styles.cardBody}>
        <div className={styles.titleRow}>
          <div className={styles.titleWrap}>
            <div className={styles.fileTitle} title={file.title ?? file.name}>
              {file.title ?? file.name}
            </div>
            <div className={styles.fileMeta}>
              {file.tags?.slice(0, 2).join(" • ") ?? file.category}
            </div>
          </div>

          <div className={styles.cardActions}>
            <TextBadge
              text={file.extension?.toUpperCase() ?? "—"}
              className={clsx(
                styles.formatBadge,
                file.status === "failed" && styles.badgeError,
              )}
            />

            <button className={styles.menuBtn} aria-label="Mais opções">
              <FaEllipsisVertical size={16} color="currentColor" />
            </button>
          </div>
        </div>

        <div className={styles.cardDesc}>{file.description ?? "—"}</div>

        <div className={styles.cardFooter}>
          <div className={styles.footerLeft}>
            {file.status === "processing" || file.status === "queued" ? (
              <div className={styles.progressWrap}>
                <div className={styles.progressBar}>
                  <div
                    className={styles.progressFill}
                    style={{
                      width: `${file.processingProgress ?? 10}%`,
                    }}
                  />
                </div>
                <span className={styles.progressText}>
                  {file.processingProgress ?? 0}%
                </span>
              </div>
            ) : (
              <div className={styles.smallMeta}>
                <span>
                  {file.sizeKb ? `${Math.round(file.sizeKb / 1024)} MB` : "—"}
                </span>
                <span className={styles.dot}>•</span>
                <span>{formatRelativeTimeFromNow(updated)}</span>
              </div>
            )}
          </div>

          <div className={styles.footerRight}>
            <button className={styles.iconBtn} title="Download">
              <FaDownload size={14} color="currentColor" />
            </button>
            <button className={styles.iconBtn} title="Abrir">
              <FaEye size={14} color="currentColor" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

const MyFilesPage: React.FC = () => {
  const { isMobileLargeDown } = useResponsive();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string | undefined>("all");
  const [sort, setSort] = useState<SortOption>("recent");
  const files = mockMyFiles;
  const filtered = useMemo(() => {
    let list = files.slice();
    if (typeFilter && typeFilter !== "all")
      list = list.filter((f) => f.extension === (typeFilter as any));
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (f) =>
          (f.title ?? f.name).toLowerCase().includes(q) ||
          (f.tags || []).some((t) => t.toLowerCase().includes(q)),
      );
    }
    if (sort === "name")
      list.sort((a, b) => (a.title ?? a.name).localeCompare(b.title ?? b.name));
    if (sort === "size") list.sort((a, b) => (b.sizeKb || 0) - (a.sizeKb || 0));
    if (sort === "status")
      list.sort((a, b) => a.status.localeCompare(b.status));
    if (sort === "recent")
      list.sort(
        (a, b) =>
          new Date(b.updatedAt ?? b.createdAt).getTime() -
          new Date(a.updatedAt ?? a.createdAt).getTime(),
      );
    return list;
  }, [files, query, typeFilter, sort]);
  return (
    <div className={styles.view}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <SearchButtonInputField
            placeholder="Buscar meus arquivos..."
            onSearch={() => {}}
            value={query}
            onChange={(v: string) => setQuery(v)}
          />
        </div>

        <div className={styles.toolbarRight}>
          <SelectDropdown<string>
            options={typeOptions}
            selected={typeFilter}
            onChange={setTypeFilter}
            placeholder="Tipo"
            icon={FaFile}
            toggleDropdownStyle={{
              height: "100%",
            }}
          />

          <SelectDropdown<SortOption>
            options={sortOptions as any}
            selected={sort}
            onChange={setSort as any}
            placeholder="Ordenar"
            icon={FaSort}
            toggleDropdownStyle={{
              height: "100%",
            }}
          />

          <button className={styles.primaryBtn}>
            <FaCloudUploadAlt color="currentColor" /> <span>Upload</span>
          </button>
        </div>
      </div>

      <div className={styles.gridWrap}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>Nenhum arquivo encontrado.</div>
        ) : (
          <div className={styles.grid}>
            {filtered.map((f) => (
              <FileCard key={f.id} file={f} />
            ))}
          </div>
        )}
      </div>

      {!isMobileLargeDown && (
        <div className={styles.pager}>
          <button className={styles.linkBtn}>Ver mais</button>
        </div>
      )}
    </div>
  );
};

export default MyFilesPage;
