import React, { useEffect, useState } from "react";
import { LuFileText, LuX } from "react-icons/lu";
import styles from "./GenerateReportFloatingPanel.module.scss";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { requestToastService } from "@/resources/toast/requestToastService";
import useGenerateReport from "@/features/reports/services/useGenerateReport.api";
import { REPORT_TYPE_MANDATORY_CONTENT } from "@/features/reports/constants/reportTypeVisuals";
import type { ReportType } from "@/features/reports/types/report.types";
import { DEFAULT_REPORT_PRIMARY_COLOR } from "./constants/generateReportPanel.constants";
import { useGenerateReportForm } from "./hooks/useGenerateReportForm";
import { useReportOriginOptions } from "./hooks/useReportOriginOptions";
import ReportPanelStep from "./components/ReportPanelStep";
import ReportTypeSelector from "./components/ReportTypeSelector";
import ReportOriginSelect from "./components/ReportOriginSelect";
import ReportFormatSelector from "./components/ReportFormatSelector";
import ReportBlocksChecklist, { BlocksSelectionToggle } from "./components/ReportBlocksChecklist";
import ReportAppearanceFields from "./components/ReportAppearanceFields";
import ReportPreview from "./components/ReportPreview";
import ReportPanelFooter from "./components/ReportPanelFooter";
import ReportScheduleFloatingPanel from "./components/ReportScheduleFloatingPanel";
import ReportGenerationResult from "./components/ReportGenerationResult";
import type { GenerateReportFloatingPanelProps } from "./types";

const ALL_REPORT_TYPES: ReportType[] = ["evaluation", "project", "event", "comparative"];

interface PanelBodyProps extends GenerateReportFloatingPanelProps {
  // Avisa o painel-pai que há um agendamento aberto ou uma requisição em voo,
  // pra ele não fechar por Esc/clique no overlay no meio disso.
  onLockChange: (locked: boolean) => void;
}

// Fica dentro do BaseFloatingPanel, então monta do zero a cada abertura —
// é isso que reseta o formulário sem um "reset" manual.
const PanelBody: React.FC<PanelBodyProps> = ({
  onClose,
  eventId,
  eventName,
  eventStatus,
  initialType,
  restricted = false,
  defaultAppearance,
  onLockChange,
}) => {
  const form = useGenerateReportForm({ eventId, initialType, restricted, defaultAppearance });
  const originOptions = useReportOriginOptions({ eventId, type: form.type, restricted });

  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [generatedReportId, setGeneratedReportId] = useState<string | null>(null);

  const { mutate: generate, isPending } = useGenerateReport({
    onSuccess: (response) => {
      const reportId = response.data?.reportId;
      if (!reportId) {
        requestToastService.error("O servidor não devolveu o identificador do relatório.");
        return;
      }
      setGeneratedReportId(reportId);
    },
    onError: (error) => {
      requestToastService.error(error.message || "Não foi possível solicitar o relatório.");
    },
  });

  useEffect(() => {
    onLockChange(isScheduleOpen || isPending);
  }, [isScheduleOpen, isPending, onLockChange]);

  // Ao desmontar (painel fechou), libera o bloqueio do pai.
  useEffect(() => () => onLockChange(false), [onLockChange]);

  const canGenerateNow = eventStatus === "completed";
  const generateBlockedReason = canGenerateNow
    ? null
    : "A geração manual só fica disponível depois que o evento for encerrado — você ainda pode agendar.";

  const blocksTotal = form.availableBlocks.length;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <span className={styles.headerIcon}>
          <LuFileText size={22} />
        </span>
        <div className={styles.headerText}>
          <h2 className={styles.title}>Gerar Relatório</h2>
          <p className={styles.subtitle}>
            Configure as opções abaixo para gerar o relatório do evento.
          </p>
        </div>
        <IconToggleButton
          icon={LuX}
          iconSize={20}
          ariaLabel="Fechar"
          onClick={onClose}
          variant="glass"
          radius="circle"
          disabled={isPending}
        />
      </header>

      {generatedReportId ? (
        <div className={styles.resultArea}>
          <ReportGenerationResult
            reportId={generatedReportId}
            format={form.format}
            onBack={() => setGeneratedReportId(null)}
            onClose={onClose}
          />
        </div>
      ) : (
        <div className={styles.body}>
          <div className={styles.mainColumn}>
            <div className={styles.scroll}>
              <ReportPanelStep
                step={1}
                title="Tipo de relatório"
                description={
                  restricted
                    ? "Você pode gerar o relatório das suas próprias avaliações."
                    : "Escolha o tipo de relatório que deseja gerar."
                }
              >
                <ReportTypeSelector
                  value={form.type}
                  onChange={form.setType}
                  allowedTypes={restricted ? ["evaluation"] : ALL_REPORT_TYPES}
                />
              </ReportPanelStep>

              <ReportPanelStep step={2} title="Filtro de origem" description={form.origin.description}>
                <ReportOriginSelect
                  key={form.type}
                  origin={form.origin}
                  eventName={eventName}
                  options={originOptions.options}
                  value={form.originId}
                  onChange={form.setOriginId}
                  isLoading={originOptions.isLoading}
                  isError={originOptions.isError}
                />
              </ReportPanelStep>

              <ReportPanelStep step={3} title="Formato de exportação" description="Escolha o formato do arquivo.">
                <ReportFormatSelector value={form.format} onChange={form.setFormat} />
              </ReportPanelStep>

              <ReportPanelStep
                step={4}
                title="Conteúdo do relatório"
                description="Selecione as peças que deseja incluir no relatório."
                headerRight={
                  <BlocksSelectionToggle
                    selectedCount={form.selectedBlockIds.length}
                    totalCount={blocksTotal}
                    allSelected={form.areAllBlocksSelected}
                    onToggleAll={form.toggleAllBlocks}
                  />
                }
              >
                <ReportBlocksChecklist
                  blocks={form.blocks}
                  selectedIds={form.selectedBlockIds}
                  isBlockDisabled={form.isBlockDisabled}
                  onToggle={form.toggleBlock}
                  topN={form.topN}
                  onTopNChange={form.setTopN}
                  mandatoryContent={REPORT_TYPE_MANDATORY_CONTENT[form.type]}
                />
              </ReportPanelStep>

              <ReportPanelStep step={5} title="Aparência" optional collapsible>
                <ReportAppearanceFields
                  format={form.format}
                  eventAppearance={defaultAppearance}
                  override={form.appearanceOverride}
                  resolved={form.resolvedAppearance}
                  hasOverride={form.hasAppearanceOverride}
                  onChange={form.updateAppearance}
                  onReset={form.resetAppearance}
                />
              </ReportPanelStep>
            </div>

            <ReportPanelFooter
              persist={form.persist}
              onPersistChange={form.setPersist}
              restricted={restricted}
              onSchedule={() => setIsScheduleOpen(true)}
              onGenerate={() => generate(form.request)}
              isGenerating={isPending}
              validationMessage={form.validationMessage}
              generateBlockedReason={generateBlockedReason}
            />
          </div>

          <div className={styles.previewColumn}>
            <ReportPreview
              type={form.type}
              format={form.format}
              eventName={eventName}
              primaryColor={form.resolvedAppearance.primaryColor || DEFAULT_REPORT_PRIMARY_COLOR}
              logoUrl={form.resolvedAppearance.logoUrl}
              blocks={form.blocks}
              selectedBlockIds={form.selectedBlockIds}
              topN={form.topN}
            />
          </div>
        </div>
      )}

      <ReportScheduleFloatingPanel
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        eventId={eventId}
        reportConfig={form.reportConfig}
        onScheduled={() => {
          setIsScheduleOpen(false);
          onClose();
        }}
      />
    </div>
  );
};

// Painel de geração de relatório (RDN Relatórios §8). Floating panel `lg` e
// não sidebar: o formulário de 5 passos + prévia lado a lado pede ~1000px, e
// é o padrão do app pra fluxos de criação/configuração (CreateEvent,
// PublishForm...), com Esc/overlay/bottom-sheet no mobile já resolvidos.
const GenerateReportFloatingPanel: React.FC<GenerateReportFloatingPanelProps> = (props) => {
  const [isLocked, setIsLocked] = useState(false);

  return (
    <BaseFloatingPanel
      isOpen={props.isOpen}
      onClose={props.onClose}
      size="lg"
      height="min(900px, calc(100vh - 3rem))"
      overflow="hidden"
      overlayDismissible={!isLocked}
    >
      <PanelBody {...props} onLockChange={setIsLocked} />
    </BaseFloatingPanel>
  );
};

export default GenerateReportFloatingPanel;
