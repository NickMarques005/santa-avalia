import React from "react";
import clsx from "clsx";
import { LuCircleX, LuRefreshCw, LuTriangleAlert } from "react-icons/lu";
import FileProgressCard from "@/shared/components/feedback/progress-bar/FileProgressCard";
import Button from "@/shared/components/controls/toggle/button/Button";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import type { ImportIssue } from "@shared/lib/csv-import";
import type { ImportCopy } from "../../../../constants/importCopy";
import styles from "./ImportReviewStep.module.scss";

const MAX_LISTED = 60;

export type ImportIssueFilter = "all" | "error" | "warning";

export type ImportReadyItem = { key: number; name: string; meta: string };

interface ImportReviewStepProps {
  copy: ImportCopy;
  pickedFile: { name: string; size: number } | null;
  readyCount: number;
  errorLineCount: number;
  warningCount: number;
  fileWarnings: string[];
  newDisciplines: string[];
  totalIssues: number;
  visibleIssues: ImportIssue[];
  filter: ImportIssueFilter;
  onFilterChange: (filter: ImportIssueFilter) => void;
  readyList: ImportReadyItem[];
  submitError: string | null;
  onReset: () => void;
}

// Revisão do arquivo lido: contadores, avisos, problemas por linha e o que vai entrar
const ImportReviewStep: React.FC<ImportReviewStepProps> = ({
  copy,
  pickedFile,
  readyCount,
  errorLineCount,
  warningCount,
  fileWarnings,
  newDisciplines,
  totalIssues,
  visibleIssues,
  filter,
  onFilterChange,
  readyList,
  submitError,
  onReset,
}) => (
  <>
    {pickedFile && (
      <FileProgressCard
        name={pickedFile.name}
        size={pickedFile.size}
        status="done"
        message="Arquivo lido"
        action={
          <Button size="sm" variant="ghost" scheme="neutral" leftIcon={LuRefreshCw} onClick={onReset}>
            Trocar
          </Button>
        }
      />
    )}

    <div className={styles.stats}>
      <div className={clsx(styles.stat, styles.ok)}>
        <strong>{readyCount}</strong>
        <span>{copy.ready}</span>
      </div>
      <div className={clsx(styles.stat, errorLineCount > 0 && styles.error)}>
        <strong>{errorLineCount}</strong>
        <span>linhas com erro</span>
      </div>
      <div className={clsx(styles.stat, warningCount > 0 && styles.warning)}>
        <strong>{warningCount}</strong>
        <span>avisos</span>
      </div>
    </div>

    {fileWarnings.map((w) => (
      <InfoMessage key={w} compact dismissible={false} variant="warning" description={w} />
    ))}

    {newDisciplines.length > 0 && (
      <InfoMessage
        dismissible={false}
        variant="default"
        title={`${newDisciplines.length} disciplina${newDisciplines.length === 1 ? " nova será criada" : "s novas serão criadas"}`}
        description={newDisciplines.join(", ")}
      />
    )}

    {totalIssues > 0 && (
      <section className={styles.block}>
        <div className={styles.blockHeader}>
          <h4>Problemas encontrados</h4>
          <div className={styles.filters} role="group" aria-label="Filtrar problemas">
            {(["all", "error", "warning"] as const).map((f) => (
              <button
                key={f}
                type="button"
                className={clsx(styles.filter, filter === f && styles.active)}
                aria-pressed={filter === f}
                onClick={() => onFilterChange(f)}
              >
                {f === "all" ? "Todos" : f === "error" ? "Erros" : "Avisos"}
              </button>
            ))}
          </div>
        </div>
        <ul className={styles.issues}>
          {visibleIssues.slice(0, MAX_LISTED * 2).map((issue, idx) => (
            <li key={`${issue.line}-${idx}`} className={styles[issue.level]}>
              {issue.level === "error" ? <LuCircleX aria-hidden /> : <LuTriangleAlert aria-hidden />}
              <span className={styles.line}>Linha {issue.line}</span>
              <span>{issue.message}</span>
            </li>
          ))}
        </ul>
        {visibleIssues.length > MAX_LISTED * 2 && (
          <p className={styles.more}>e mais {visibleIssues.length - MAX_LISTED * 2} — baixe as linhas com erro para ver todas.</p>
        )}
      </section>
    )}

    {readyList.length > 0 && (
      <section className={styles.block}>
        <h4>
          {copy.willImport} ({readyList.length})
        </h4>
        <ul className={styles.ready}>
          {readyList.slice(0, MAX_LISTED).map((item) => (
            <li key={item.key}>
              <span className={styles.readyName}>{item.name}</span>
              {item.meta && <span className={styles.readyMeta}>{item.meta}</span>}
            </li>
          ))}
        </ul>
        {readyList.length > MAX_LISTED && <p className={styles.more}>e mais {readyList.length - MAX_LISTED}.</p>}
      </section>
    )}

    {submitError && <InfoMessage dismissible={false} variant="error" title="A importação falhou" description={submitError} />}
  </>
);

export default ImportReviewStep;
