import React, { useState } from "react";
import { LuDownload, LuFileUp, LuRefreshCw, LuUpload } from "react-icons/lu";
import useMinimumDurationLoading from "@/shared/hooks/loading/useMinimumDurationLoading";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { useResourceImport, type ResourceImportOptions } from "../../hooks/useResourceImport";
import { IMPORT_COPY, countResources } from "../../constants/importCopy";
import ImportFileStep from "./components/ImportFileStep";
import ImportReviewStep, { type ImportIssueFilter, type ImportReadyItem } from "./components/ImportReviewStep";
import ImportSuccessStep from "./components/ImportSuccessStep";
import styles from "./ImportResourcesFloatingPanel.module.scss";

type Props = ResourceImportOptions & {
  isOpen: boolean;
  onClose: () => void;
  /** trava de fase/permissão — mostra o motivo e bloqueia o envio */
  lockReason?: string | null;
};

const ImportResourcesFloatingPanel: React.FC<Props> = ({ isOpen, onClose, lockReason, ...options }) => {
  const copy = IMPORT_COPY[options.kind];
  const flow = useResourceImport(options);
  const [filter, setFilter] = useState<ImportIssueFilter>("all");
  // Arquivos de até 1 MB são lidos quase na hora: segura o card de progresso o bastante para ser visto
  const showReading = useMinimumDurationLoading(flow.isReading, 600);
  const step = showReading ? "file" : flow.step;

  const close = () => {
    flow.reset();
    setFilter("all");
    onClose();
  };

  const visibleIssues = flow.issues.filter((i) => filter === "all" || i.level === filter);
  const warningCount = flow.issues.filter((i) => i.level === "warning").length;

  const readyList: ImportReadyItem[] =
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
          subtitle={`Cadastre ${copy.several} ${copy.many} de uma vez a partir de um arquivo CSV.`}
          onClose={close}
        />

        <FloatingPanelContent>
          {lockReason && <InfoMessage dismissible={false} variant="warning" title="Importação travada" description={lockReason} />}

          {step === "file" && (
            <ImportFileStep
              kind={options.kind}
              isReading={showReading}
              pickedFile={flow.pickedFile}
              readProgress={flow.readProgress}
              fileError={flow.fileError}
              hints={flow.template.hints}
              onFile={(file) => void flow.loadFile(file)}
              onReset={flow.reset}
              onDownloadTemplate={flow.downloadTemplate}
            />
          )}

          {step === "review" && (
            <ImportReviewStep
              copy={copy}
              pickedFile={flow.pickedFile}
              readyCount={flow.readyCount}
              errorLineCount={flow.errorLineCount}
              warningCount={warningCount}
              fileWarnings={flow.fileWarnings}
              newDisciplines={newDisciplines}
              totalIssues={flow.issues.length}
              visibleIssues={visibleIssues}
              filter={filter}
              onFilterChange={setFilter}
              readyList={readyList}
              submitError={flow.submitError}
              onReset={flow.reset}
            />
          )}

          {step === "done" && flow.outcome && (
            <ImportSuccessStep
              copy={copy}
              createdCount={flow.outcome.createdCount}
              createdDisciplines={flow.outcome.createdDisciplines}
              refusedCount={flow.outcome.failures.length}
              errorLineCount={flow.errorLineCount}
            />
          )}
        </FloatingPanelContent>

        <FloatingPanelFooter>
          {step === "done" ? (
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
              {step === "review" && flow.errorLineCount > 0 && (
                <Button variant="outline" scheme="neutral" leftIcon={LuDownload} onClick={flow.downloadRejected}>
                  Baixar linhas com erro
                </Button>
              )}
              {step === "review" && (
                <Button
                  leftIcon={LuUpload}
                  onClick={flow.submit}
                  loading={flow.isSubmitting}
                  disabled={flow.readyCount === 0 || !!lockReason}
                >
                  Importar {countResources(flow.readyCount, copy)}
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
