import React, { useRef, useState } from "react";
import clsx from "clsx";
import {
  LuCircleCheck,
  LuCircleX,
  LuDownload,
  LuFileSpreadsheet,
  LuFileUp,
  LuRefreshCw,
  LuTriangleAlert,
  LuUpload,
} from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import HelpButton from "@/features/documentation/components/HelpButton";
import { useResourceImport, type ResourceImportOptions } from "../../hooks/useResourceImport";
import styles from "./ImportResourcesFloatingPanel.module.scss";

const MAX_LISTED = 60;

const COPY = {
  projects: { title: "Importar projetos", one: "projeto", many: "projetos", created: "importados" },
  disciplines: { title: "Importar disciplinas", one: "disciplina", many: "disciplinas", created: "importadas" },
} as const;

type Props = ResourceImportOptions & {
  isOpen: boolean;
  onClose: () => void;
  /** trava de fase/permissão — mostra o motivo e bloqueia o envio */
  lockReason?: string | null;
};

const ImportResourcesFloatingPanel: React.FC<Props> = ({ isOpen, onClose, lockReason, ...options }) => {
  const copy = COPY[options.kind];
  const flow = useResourceImport(options);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [filter, setFilter] = useState<"all" | "error" | "warning">("all");

  const close = () => {
    flow.reset();
    setFilter("all");
    onClose();
  };

  const pick = (files: FileList | null) => {
    const file = files?.[0];
    if (file) void flow.loadFile(file);
    if (inputRef.current) inputRef.current.value = "";
  };

  const plural = (n: number) => `${n} ${n === 1 ? copy.one : copy.many}`;
  const visibleIssues = flow.issues.filter((i) => filter === "all" || i.level === filter);
  const warningCount = flow.issues.filter((i) => i.level === "warning").length;

  const readyList =
    flow.preview?.kind === "projects"
      ? flow.preview.data.projects.map((p) => ({
          key: p.lines[0],
          name: p.payload.name,
          meta: [
            `${p.payload.groupMembers.length} membro${p.payload.groupMembers.length === 1 ? "" : "s"}`,
            p.payload.disciplineNames?.join(", "),
          ]
            .filter(Boolean)
            .join(" · "),
        }))
      : (flow.preview?.data.items ?? []).map((i) => ({
          key: i.line,
          name: i.payload.name,
          meta: i.payload.academicResponsibles?.map((r) => r.name).join(", ") ?? "",
        }));
  const newDisciplines = flow.preview?.kind === "projects" ? flow.preview.data.newDisciplines : [];

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={close} height="100%" overflow="hidden">
      <div className={styles.panel}>
        <FloatingPanelHeader
          title={copy.title}
          icon={LuFileUp}
          subtitle={`Cadastre vários ${copy.many} de uma vez a partir de um arquivo CSV.`}
          onClose={close}
        />

        <FloatingPanelContent>
          {lockReason && <InfoMessage dismissible={false} variant="warning" title="Importação travada" description={lockReason} />}

          {flow.step === "file" && (
            <>
              <label
                className={clsx(styles.dropzone, isDragging && styles.dragging)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  pick(e.dataTransfer.files);
                }}
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept=".csv,text/csv"
                  className={styles.hiddenInput}
                  onChange={(e) => pick(e.target.files)}
                  disabled={flow.isReading}
                />
                <LuUpload size={28} aria-hidden />
                <strong>{flow.isReading ? "Lendo arquivo…" : isDragging ? "Solte o arquivo aqui" : "Clique ou arraste o arquivo CSV"}</strong>
                <span>Até 1 MB. No Excel: Arquivo → Salvar como → CSV.</span>
              </label>

              {flow.fileError && (
                <InfoMessage dismissible={false} variant="error" title="Não deu para usar esse arquivo" description={flow.fileError} />
              )}

              <section className={styles.guide}>
                <div className={styles.guideHeader}>
                  <div>
                    <h4>Como montar o arquivo</h4>
                    <p>
                      Use o modelo: a primeira linha é o cabeçalho e{" "}
                      {options.kind === "projects" ? "cada linha é um membro da equipe." : "cada linha é uma disciplina."}
                    </p>
                  </div>
                  <div className={styles.guideActions}>
                    <HelpButton slug="eventos/criacao/importacao-csv" size="sm" variant="ghost" ariaLabel="Ajuda sobre a importação via CSV" />
                    <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuDownload} onClick={flow.downloadTemplate}>
                      Baixar modelo
                    </Button>
                  </div>
                </div>
                <dl className={styles.hints}>
                  {flow.template.hints.map((h) => (
                    <div key={h.column}>
                      <dt>{h.column}</dt>
                      <dd>{h.text}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </>
          )}

          {flow.step === "review" && (
            <>
              <div className={styles.fileRow}>
                <LuFileSpreadsheet size={18} aria-hidden />
                <span className={styles.fileName}>{flow.fileName}</span>
                <Button size="sm" variant="ghost" scheme="neutral" leftIcon={LuRefreshCw} onClick={flow.reset}>
                  Trocar arquivo
                </Button>
              </div>

              <div className={styles.stats}>
                <div className={clsx(styles.stat, styles.ok)}>
                  <strong>{flow.readyCount}</strong>
                  <span>prontos para importar</span>
                </div>
                <div className={clsx(styles.stat, flow.errorLineCount > 0 && styles.error)}>
                  <strong>{flow.errorLineCount}</strong>
                  <span>linhas com erro</span>
                </div>
                <div className={clsx(styles.stat, warningCount > 0 && styles.warning)}>
                  <strong>{warningCount}</strong>
                  <span>avisos</span>
                </div>
              </div>

              {flow.fileWarnings.map((w) => (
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

              {flow.issues.length > 0 && (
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
                          onClick={() => setFilter(f)}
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
                  <h4>Serão importados ({readyList.length})</h4>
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

              {flow.submitError && (
                <InfoMessage dismissible={false} variant="error" title="A importação falhou" description={flow.submitError} />
              )}
            </>
          )}

          {flow.step === "done" && flow.outcome && (
            <div className={styles.done}>
              <LuCircleCheck size={40} className={styles.doneIcon} aria-hidden />
              <h3>
                {plural(flow.outcome.createdCount)} {flow.outcome.createdCount === 1 ? copy.created.replace(/s$/, "") : copy.created}
              </h3>
              {flow.outcome.createdDisciplines.length > 0 && (
                <p>Disciplinas criadas: {flow.outcome.createdDisciplines.join(", ")}.</p>
              )}
              {flow.outcome.failures.length > 0 && (
                <section className={clsx(styles.block, styles.alignStart)}>
                  <h4>Não importados pelo servidor ({flow.outcome.failures.length})</h4>
                  <ul className={styles.issues}>
                    {flow.outcome.failures.slice(0, MAX_LISTED).map((f, idx) => (
                      <li key={`${f.name}-${idx}`} className={styles.error}>
                        <LuCircleX aria-hidden />
                        <span className={styles.line}>{f.name}</span>
                        <span>{f.reason}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}
        </FloatingPanelContent>

        <FloatingPanelFooter>
          {flow.step === "done" ? (
            <>
              {flow.errorLineCount > 0 && (
                <Button variant="outline" scheme="neutral" leftIcon={LuDownload} onClick={flow.downloadRejected}>
                  Baixar linhas com erro
                </Button>
              )}
              <Button variant="outline" scheme="neutral" leftIcon={LuRefreshCw} onClick={flow.reset}>
                Importar outro arquivo
              </Button>
              <Button onClick={close}>Concluir</Button>
            </>
          ) : (
            <>
              <Button variant="outline" scheme="neutral" onClick={close}>
                Cancelar
              </Button>
              {flow.step === "review" && flow.errorLineCount > 0 && (
                <Button variant="outline" scheme="neutral" leftIcon={LuDownload} onClick={flow.downloadRejected}>
                  Baixar linhas com erro
                </Button>
              )}
              {flow.step === "review" && (
                <Button
                  leftIcon={LuUpload}
                  onClick={flow.submit}
                  loading={flow.isSubmitting}
                  disabled={flow.readyCount === 0 || !!lockReason}
                >
                  Importar {plural(flow.readyCount)}
                </Button>
              )}
            </>
          )}
        </FloatingPanelFooter>
      </div>
    </BaseFloatingPanel>
  );
};

export default ImportResourcesFloatingPanel;
