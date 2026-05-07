import React from "react";
import styles from "./FilesOverviewPage.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { AppFile } from "@/shared/types/features/file/file.types";
import mockOverviewFiles from "@/shared/mocks/overviewFileMockData";
import {
  FaEllipsisVertical,
  FaEye,
  FaFileImport,
  FaFolderOpen,
  FaFolderPlus,
  FaUpload,
} from "react-icons/fa6";
import {
  FaCloudUploadAlt,
  FaFileAlt,
  FaSearch,
  FaShareAlt,
} from "react-icons/fa";

const StatCard: React.FC<{
  title: string;
  value: string | number;
  accent?: "red" | "blue" | "green" | "purple";
}> = ({ title, value }) => {
  return (
    <div className={styles.statCard}>
      <div className={styles.statIcon}>
        <FaFolderOpen size={20} color="currentColor" />
      </div>
      <div className={styles.statBody}>
        <div className={styles.statValue}>{value}</div>
        <div className={styles.statTitle}>{title}</div>
      </div>
    </div>
  );
};

const StorageBar: React.FC<{
  usedKb: number;
  quotaKb: number;
}> = ({ usedKb, quotaKb }) => {
  const pct = Math.min(100, Math.round((usedKb / Math.max(1, quotaKb)) * 100));
  return (
    <div className={styles.storageCard}>
      <div className={styles.storageHeader}>
        <div>
          <div className={styles.storageTitle}>Armazenamento</div>
          <div className={styles.storageSubtitle}>
            {(usedKb / 1024).toFixed(1)} MB usados de{" "}
            {(quotaKb / 1024).toFixed(0)} MB
          </div>
        </div>
        <TextBadge text={`${pct}%`} className={styles.storageBadge} />
      </div>

      <div className={styles.storageProgressWrap}>
        <div className={styles.storageProgress}>
          <div
            className={styles.storageProgressFill}
            style={{
              width: `${pct}%`,
            }}
          />
        </div>
        <div className={styles.storageInfo}>
          <span>Plan: Básico</span>
          <span className={styles.smallMuted}>
            {Math.round(quotaKb / 1024 / 1024)} GB total
          </span>
        </div>
      </div>
    </div>
  );
};

const RepoCard: React.FC<{
  title: string;
  subtitle?: string;
  tags?: string[];
}> = ({ title, subtitle, tags = [] }) => {
  return (
    <div className={styles.repoCard}>
      <div className={styles.repoHeader}>
        <div className={styles.repoTitle}>{title}</div>
        <TextBadge text="Repo" className={styles.repoBadge} />
      </div>
      <div className={styles.repoSubtitle}>{subtitle}</div>
      <div className={styles.repoTags}>
        {tags.slice(0, 3).map((t) => (
          <span key={t} className={styles.tag}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

const RecentFileRow: React.FC<{
  idx: number;
  file: AppFile;
}> = ({ idx, file }) => {
  const name = file.title ?? file.name;
  const updated = file.updatedAt ?? file.createdAt;
  const status = file.status ?? "ready";
  return (
    <tr className={styles.recentRow}>
      <td className={styles.colIndex}>{idx + 1}</td>
      <td className={styles.colName}>
        <div className={styles.fileTitle}>{name}</div>
        <div className={styles.fileSubtitle}>{file.description ?? "—"}</div>
      </td>
      <td className={styles.colMeta}>{file.extension?.toUpperCase() ?? "—"}</td>
      <td className={styles.colMeta}>
        {file.sizeKb ? `${Math.round(file.sizeKb / 1024)} MB` : "—"}
      </td>
      <td className={styles.colMeta}>
        <TextBadge text={status} className={styles.smallBadge} />
      </td>
      <td className={styles.colTime}>
        {updated ? formatRelativeTimeFromNow(updated) : "—"}
      </td>
      <td className={styles.colActions}>
        <button className={styles.iconBtn} aria-label="Ver">
          <FaEye size={14} color="currentColor" />
        </button>
        <button className={styles.iconBtn} aria-label="Mais">
          <FaEllipsisVertical size={14} color="currentColor" />
        </button>
      </td>
    </tr>
  );
};

const FilesOverviewPage: React.FC = () => {
  const { isMobileLargeDown } = useResponsive();
  const files = mockOverviewFiles;
  const totalFiles = files.length;
  const inRepo = files.filter((f) => f.visibility === "public").length;
  const processing = files.filter(
    (f) => f.status === "processing" || f.status === "queued",
  ).length;
  const storageUsedKb = files.reduce((acc, f) => acc + (f.sizeKb || 0), 0);
  const storageQuotaKb = 1024 * 1024 * 10; // 10 GB demo

  const recentFiles = files.slice(0, 6);
  return (
    <div className={styles.view}>
      {/* Header */}
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Central de Arquivos</h1>
          <p className={styles.subtitle}>
            Gerencie uploads, repositório e transformações de arquivos.
          </p>
        </div>

        <div className={styles.headerActions}>
          <button className={styles.primaryBtn}>
            <FaCloudUploadAlt color="currentColor" /> <span>Upload</span>
          </button>

          <button className={styles.ghostBtn}>
            <FaFolderPlus color="currentColor" /> <span>Novo repositório</span>
          </button>

          <button className={styles.ghostBtn}>
            <FaSearch color="currentColor" /> <span>Pesquisar</span>
          </button>
        </div>
      </header>

      {/* Top stats */}
      <div className={styles.statsGrid}>
        <StatCard title="Arquivos totais" value={totalFiles} />
        <StatCard title="No repositório" value={inRepo} />
        <StatCard title="Em processamento" value={processing} />
        <StorageBar usedKb={storageUsedKb} quotaKb={storageQuotaKb} />
      </div>

      {/* Main area */}
      <div className={styles.mainGrid}>
        <div className={styles.leftCol}>
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h3>Recentes</h3>
              <div className={styles.sectionActions}>
                <button className={styles.linkBtn}>Ver tudo</button>
                <button className={styles.linkBtn}>Limpar filtros</button>
              </div>
            </div>

            {/* Desktop table / Mobile list */}
            {!isMobileLargeDown ? (
              <div className={styles.tableWrap}>
                <table className={styles.recentTable}>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Arquivo</th>
                      <th>Tipo</th>
                      <th>Tamanho</th>
                      <th>Status</th>
                      <th>Atualizado</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentFiles.map((f, i) => (
                      <RecentFileRow key={f.id} idx={i} file={f} />
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className={styles.mobileList}>
                {recentFiles.map((f) => (
                  <article key={f.id} className={styles.mobileCard}>
                    <div className={styles.mobileRowLeft}>
                      <div className={styles.avatarMini}>
                        <FaFileAlt color="currentColor" />
                      </div>
                      <div>
                        <div className={styles.mobileTitle}>{f.title}</div>
                        <div className={styles.mobileSubtitle}>
                          {f.description ?? "—"}
                        </div>
                      </div>
                    </div>

                    <div className={styles.mobileRowRight}>
                      <TextBadge
                        text={f.extension?.toUpperCase() ?? "—"}
                        className={styles.smallBadge}
                      />
                      <div className={styles.mobileMeta}>
                        {f.sizeKb ? `${Math.round(f.sizeKb / 1024)} MB` : "—"}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h3>Repositório — Destaques</h3>
              <div className={styles.sectionActions}>
                <button className={styles.linkBtn}>Gerenciar</button>
              </div>
            </div>

            <div className={styles.repoGrid}>
              <RepoCard
                title="Template Formulário - Inscrição"
                subtitle="DOCX - padronizado"
                tags={["forms", "inscrição"]}
              />
              <RepoCard
                title="Planilha Notas — Modelo"
                subtitle="CSV com rubricas"
                tags={["grades", "csv"]}
              />
              <RepoCard
                title="Contrato — Modelo"
                subtitle="PDF para download"
                tags={["legal", "template"]}
              />
            </div>
          </div>
        </div>

        <aside className={styles.rightCol}>
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h3>Quick actions</h3>
            </div>

            <div className={styles.actionsStack}>
              <button className={styles.actionItem}>
                <FaUpload color="currentColor" /> <span>Upload rápido</span>
              </button>

              <button className={styles.actionItem}>
                <FaFileImport color="currentColor" />{" "}
                <span>Importar e mapear CSV</span>
              </button>

              <button className={styles.actionItem}>
                <FaShareAlt color="currentColor" />{" "}
                <span>Compartilhar pasta</span>
              </button>
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h3>Atividade recente</h3>
            </div>

            <ul className={styles.activityList}>
              <li>
                <span className={styles.activityTime}>Agora</span> Upload
                recebido — <strong>planilha_notas.csv</strong>
              </li>
              <li>
                <span className={styles.activityTime}>1h</span> Reprocessamento
                concluído — <strong>relatorio_v2.pdf</strong>
              </li>
              <li>
                <span className={styles.activityTime}>2d</span> Arquivo{" "}
                <strong>form_template.docx</strong> enviado para repositório
                (aguardando aprovação)
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default FilesOverviewPage;
