import React, { useMemo, useState } from "react";
import styles from "./RepositoryLayout.module.scss";
import SearchButtonInputField from "@/shared/components/input/SearchButtonInputField";
import SelectDropdown from "@/shared/components/dropdown/SelectDropdown";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import TextBadge from "@/shared/components/badge/TextBadge";
import { AppFile } from "@/shared/types/features/file/file.types";
import clsx from "clsx";
import mockRepositoryFiles from "@/shared/mocks/repositoryFilesMockData";

/**
 * RepositoryLayout
 * - Busca, filtros (tipo / evento / tag), ordenação, toggle view (grid / list)
 * - Usa mockRepositoryFiles para popular
 */

type SortOpt = "recent" | "name" | "size";

const sortOptions = [
  { value: "recent", label: "Mais recentes" },
  { value: "name", label: "Nome (A → Z)" },
  { value: "size", label: "Tamanho" },
];

const typeOptions = [
  { value: "all", label: "Todos" },
  { value: "pdf", label: "PDF" },
  { value: "docx", label: "Word" },
  { value: "csv", label: "CSV" },
  { value: "xlsx", label: "Excel" },
];

const RepositoryCard: React.FC<{ file: AppFile; onAction?: (action: string, file: AppFile) => void }> = ({ file, onAction }) => {
  const hasPreview = !!file.previewUrl || !!file.previewSnapshot;
  return (
    <article className={styles.repoCard}>
      <div className={styles.cardPreview}>
        {file.previewUrl ? (
          // imagem de preview se disponível
          <img src={file.previewUrl} alt={`Preview ${file.title ?? file.name}`} className={styles.previewImg} />
        ) : hasPreview ? (
          <div className={styles.previewBox}>
            <div className={styles.previewTitle}>Pré-visualização</div>
            <div className={styles.previewHint}>{file.previewSnapshot ? `${file.previewSnapshot.length} pontos` : file.extension?.toUpperCase()}</div>
          </div>
        ) : (
          <div className={styles.previewEmpty}>
            <BaseIcon name={file.extension === "pdf" ? "FaFilePdf" : file.extension === "docx" ? "FaFileWord" : "FaFileAlt"} size={36} />
            <div className={styles.previewEmptyLabel}>Sem preview</div>
          </div>
        )}
      </div>

      <div className={styles.cardBody}>
        <div className={styles.cardHead}>
          <div>
            <h3 className={styles.cardTitle} title={file.title ?? file.name}>
              {file.title ?? file.name}
            </h3>
            <div className={styles.cardSubtitle}>{file.description ?? "—"}</div>
          </div>

          <div className={styles.cardBadges}>
            {file.tags?.slice(0, 2).map((t) => (
              <TextBadge key={t} text={t} className={styles.tagBadge} />
            ))}
          </div>
        </div>

        <div className={styles.cardMeta}>
          <span className={styles.metaItem}>{file.extension?.toUpperCase()}</span>
          <span className={styles.metaDot}>•</span>
          <span className={styles.metaItem}>{Math.round((file.sizeKb || 0) / 1024)} MB</span>
          <span className={styles.metaDot}>•</span>
          <span className={styles.metaItem}>{file.ownerName}</span>
        </div>

        <div className={styles.cardActions}>
          <button className={styles.actionPrimary} onClick={() => onAction?.("use", file)}>
            <BaseIcon name="FaCopy" /> <span>Usar</span>
          </button>

          <div className={styles.actionGroup}>
            <button className={styles.iconBtn} title="Baixar" onClick={() => onAction?.("download", file)}>
              <BaseIcon name="FaDownload" />
            </button>

            <button className={styles.iconBtn} title="Abrir" onClick={() => onAction?.("open", file)}>
              <BaseIcon name="FaEye" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

const RepositoryLayout: React.FC = () => {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<string | undefined>("all");
  const [sort, setSort] = useState<SortOpt>("recent");
  const [view, setView] = useState<"grid" | "list">("grid");

  const files = mockRepositoryFiles;

  const events = useMemo(() => {
    const map = new Map<string, string | null>();
    files.forEach((f) => {
      if (f.eventId) map.set(f.eventId, f.eventId);
    });
    return [{ value: "all", label: "Todos os eventos" }, ...Array.from(map.keys()).map((k) => ({ value: k, label: k }))];
  }, [files]);

  const filtered = useMemo(() => {
    let list = files.slice();
    if (type && type !== "all") list = list.filter((f) => f.extension === (type as any));
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((f) => (f.title ?? f.name).toLowerCase().includes(q) || (f.tags || []).some((t) => t.toLowerCase().includes(q)));
    }
    if (sort === "recent") list.sort((a, b) => new Date(b.updatedAt ?? b.createdAt).getTime() - new Date(a.updatedAt ?? a.createdAt).getTime());
    if (sort === "name") list.sort((a, b) => (a.title ?? a.name).localeCompare(b.title ?? b.name));
    if (sort === "size") list.sort((a, b) => (b.sizeKb || 0) - (a.sizeKb || 0));
    return list;
  }, [files, query, type, sort]);

  const handleAction = (action: string, file: AppFile) => {
    // handlers mock — substitua por lógica real
    if (action === "download") {
      // mock: abrir link de download / toast
      // window.open(`/api/files/${file.id}/download`);
      console.log("download", file.id);
    } else if (action === "use") {
      console.log("use/clone", file.id);
    } else if (action === "open") {
      console.log("open", file.id);
    }
  };

  return (
    <div className={styles.view}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Repositório</h1>
          <p className={styles.subtitle}>Arquivos públicos e compartilhados — prontos para baixar ou reutilizar.</p>
        </div>

        <div className={styles.headerActions}>
          <div className={styles.searchWrap}>
            <SearchButtonInputField placeholder="Buscar no repositório..." onSearch={() => {}} value={query} onChange={(v: string) => setQuery(v)} />
          </div>

          <SelectDropdown<string> options={typeOptions} selected={type} onChange={setType} placeholder="Tipo" iconName="FaFile" toggleDropdownStyle={{ height: "100%" }} />

          <SelectDropdown<SortOpt> options={sortOptions as any} selected={sort} onChange={setSort as any} placeholder="Ordenar" iconName="FaSort" toggleDropdownStyle={{ height: "100%" }} />

          <div className={styles.viewToggle}>
            <button className={clsx(styles.iconSmall, view === "grid" && styles.iconActive)} onClick={() => setView("grid")} title="Ver em grid">
              <BaseIcon name="FaThLarge" />
            </button>
            <button className={clsx(styles.iconSmall, view === "list" && styles.iconActive)} onClick={() => setView("list")} title="Ver em lista">
              <BaseIcon name="FaBars" />
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        {view === "grid" ? (
          <div className={styles.grid}>
            {filtered.map((f) => (
              <RepositoryCard key={f.id} file={f} onAction={handleAction} />
            ))}
          </div>
        ) : (
          <div className={styles.listWrap}>
            <table className={styles.repoTable}>
              <thead>
                <tr>
                  <th>Arquivo</th>
                  <th>Descrição</th>
                  <th>Tipo</th>
                  <th>Tamanho</th>
                  <th>Proprietário</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((f) => (
                  <tr key={f.id}>
                    <td className={styles.tdTitle}>
                      <div className={styles.rowTitle}>
                        <BaseIcon name={f.extension === "pdf" ? "FaFilePdf" : f.extension === "docx" ? "FaFileWord" : "FaFileAlt"} />
                        <span>{f.title ?? f.name}</span>
                      </div>
                    </td>
                    <td className={styles.tdDesc}>{f.description ?? "—"}</td>
                    <td>{f.extension?.toUpperCase()}</td>
                    <td>{Math.round((f.sizeKb || 0) / 1024)} MB</td>
                    <td>{f.ownerName}</td>
                    <td className={styles.tdActions}>
                      <button className={styles.iconBtn} onClick={() => handleAction("download", f)} title="Baixar">
                        <BaseIcon name="FaDownload" />
                      </button>
                      <button className={styles.iconBtn} onClick={() => handleAction("open", f)} title="Abrir">
                        <BaseIcon name="FaEye" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        <div className={styles.resultsInfo}>{filtered.length} arquivos encontrados</div>
        <div>
          <button className={styles.linkBtn}>Ver mais</button>
        </div>
      </footer>
    </div>
  );
};

export default RepositoryLayout;