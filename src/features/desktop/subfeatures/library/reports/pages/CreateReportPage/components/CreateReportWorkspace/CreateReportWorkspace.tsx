import React, { useCallback, useMemo, useState } from "react";
import { LuFileSearch } from "react-icons/lu";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { requestToastService } from "@/resources/toast/requestToastService";
import Button from "@/shared/components/controls/toggle/button/Button";
import type { ReportOriginSource } from "@/features/reports/types/reportOrigin.types";
import { REPORT_CONTEXT_CONFIG } from "@/features/reports/constants/reportContext.constants";
import { useReportContextTypes } from "@/features/reports/services/useReportCatalog.api";
import type { ReportOriginRowItem } from "../../helpers/reportOriginRow.helpers";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";
import { initialFromConfig } from "@/features/reports/helpers/reportPreset.helpers";
import ReportTemplateFloatingPanel from "@/features/templates/components/report/ReportTemplateFloatingPanel";
import useGenerateReport from "@/features/reports/services/useGenerateReport.api";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { REPORT_TYPE_MANDATORY_CONTENT } from "@/features/reports/constants/reportTypeVisuals";
import type {
  ReportFormatType,
  ReportType,
} from "@/features/reports/types/report.types";
import { DEFAULT_REPORT_PRIMARY_COLOR } from "@/features/reports/components/GenerateReportFloatingPanel/constants/generateReportPanel.constants";
import { useGenerateReportForm } from "@/features/reports/components/GenerateReportFloatingPanel/hooks/useGenerateReportForm";
import { useReportOriginOptions } from "@/features/reports/components/GenerateReportFloatingPanel/hooks/useReportOriginOptions";
import ReportPanelStep from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportPanelStep";
import ReportTypeSelector from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportTypeSelector";
import ReportOriginSelect from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportOriginSelect";
import ReportFormatSelector from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportFormatSelector";
import ReportBlocksChecklist, {
  BlocksSelectionToggle,
} from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportBlocksChecklist";
import ReportAppearanceFields from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportAppearanceFields";
import ReportGroupByField from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportGroupByField";
import ReportPreview from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportPreview";
import ReportPanelFooter from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportPanelFooter";
import CreateReportOriginRow from "../CreateReportOriginRow/CreateReportOriginRow";
import CreateReportStepper, {
  type StepperStep,
  type StepperStepState,
} from "../CreateReportStepper/CreateReportStepper";
import CreateReportSuccess from "../CreateReportSuccess/CreateReportSuccess";
import CreateReportTemplates from "../CreateReportTemplates/CreateReportTemplates";
import CreateReportRecent from "../CreateReportRecent/CreateReportRecent";
import CreateReportPreviewPanel from "../CreateReportPreviewPanel/CreateReportPreviewPanel";
import { useScrollToElement } from "@/shared/hooks/ui/scroll/useScrollToElement";
import styles from "./CreateReportWorkspace.module.scss";

interface CreateReportWorkspaceProps {
  // Como a origem aparece no passo 0 / resumo.
  originRow: ReportOriginRowItem;
  // Evento ou apresentação, com as regras resolvidas.
  origin: ReportOriginSource;
  // Modelo aplicado pelos cartões de "Comece de um modelo" — remonta o workspace (ver CreateReportPage).
  preset?: ReportPreset;
  onChangeOrigin: () => void;
  onApplyTemplate: (preset: ReportPreset) => void;
}

const STEP_ANCHOR = {
  event: "create-report-step-event",
  type: "create-report-step-type",
  origin: "create-report-step-origin",
  format: "create-report-step-format",
  content: "create-report-step-content",
  appearance: "create-report-step-appearance",
} as const;

// Passo (1–4) a partir do qual já dá pra gerar; o 5 (aparência) é opcional.
const LAST_REQUIRED_STEP = 4;

// Formulário de geração da página `/criar` — os mesmos passos e o mesmo estado
// (`useGenerateReportForm`) do painel de geração, só que em sequência: o passo N
// só abre quando o N-1 foi concluído, e tipo/formato começam sem valor.
const CreateReportWorkspace: React.FC<CreateReportWorkspaceProps> = ({
  originRow,
  origin,
  preset,
  onChangeOrigin,
  onApplyTemplate,
}) => {
  const { isLaptopDown } = useResponsive();
  const contextLabel = REPORT_CONTEXT_CONFIG[origin.context].label;
  const contextTypes = useReportContextTypes(origin.context);

  const form = useGenerateReportForm({ origin, preset, restricted: false });
  const originOptions = useReportOriginOptions({ origin, type: form.type });

  // `stage` = quantos passos já foram concluídos; o passo N abre quando `stage >= N - 1`.
  // Um modelo aplicado já traz o tipo (e formato/peças pré-preenchidos, a confirmar).
  const [stage, setStage] = useState(preset ? 1 : 0);
  const [formatChosen, setFormatChosen] = useState(Boolean(preset));
  const advance = useCallback(
    (step: number) => setStage((s) => (s === step - 1 ? step : s)),
    [],
  );

  const [isSaveTemplateOpen, setIsSaveTemplateOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [generatedReportId, setGeneratedReportId] = useState<string | null>(
    null,
  );

  const { mutate: generate, isPending } = useGenerateReport({
    onSuccess: (response) => {
      const reportId = response.data?.reportId;
      if (!reportId) {
        requestToastService.error(
          "O servidor não devolveu o identificador do relatório.",
        );
        return;
      }
      setGeneratedReportId(reportId);
    },
    onError: (error) => {
      requestToastService.error(
        error.message || "Não foi possível solicitar o relatório.",
      );
    },
  });

  // Ao pedir a geração, o card de acompanhamento (loading → resultado) toma o lugar do formulário;
  // se ele não estiver à vista (usuário clicou lá embaixo), rola o container da página até ele.
  const [generationCard, setGenerationCard] = useState<HTMLDivElement | null>(null);
  useScrollToElement(generationCard, { block: "start" });

  const scrollToStep = useCallback((id: string) => {
    document
      .getElementById(STEP_ANCHOR[id as keyof typeof STEP_ANCHOR])
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }, []);

  const handleTypeChange = (next: ReportType) => {
    const changed = next !== form.type;
    form.setType(next);
    // Trocar o tipo zera origem e peças, então volta pra origem.
    setStage((s) => (changed && s >= 1 ? 1 : Math.max(s, 1)));
  };

  const handleOriginChange = (value: string | undefined) => {
    form.setOriginId(value);
    if (!form.origin.required) return;
    if (value) advance(2);
    else setStage((s) => Math.min(s, 1));
  };

  const handleFormatChange = (next: ReportFormatType) => {
    form.setFormat(next);
    setFormatChosen(true);
    advance(3);
  };

  const stepState = (step: number): StepperStepState =>
    stage >= step ? "done" : stage === step - 1 ? "current" : "pending";
  const isLocked = (step: number) => stage < step - 1;

  const typeLabel = TYPE_CONFIG[form.type].label;
  const originLabel =
    originOptions.options.find((option) => option.value === form.originId)
      ?.label ??
    (form.origin.placeholder || form.origin.label);
  const formatLabel =
    form.format === "docx" ? "Word" : form.format.toUpperCase();
  const blocksTotal = form.availableBlocks.length;

  const steps = useMemo<StepperStep[]>(
    () => [
      { id: "event", label: contextLabel, subtitle: originRow.name, state: "done" },
      {
        id: "type",
        label: "Tipo",
        subtitle: stage >= 1 ? typeLabel : undefined,
        state: stepState(1),
      },
      {
        id: "origin",
        label: "Origem",
        subtitle: stage >= 2 ? originLabel : undefined,
        state: stepState(2),
      },
      {
        id: "format",
        label: "Formato",
        subtitle: stage >= 3 ? formatLabel : undefined,
        state: stepState(3),
      },
      {
        id: "content",
        label: "Conteúdo",
        subtitle:
          stage >= 4
            ? `${form.selectedBlockIds.length} de ${blocksTotal} selecionadas`
            : undefined,
        state: stepState(4),
      },
      {
        id: "appearance",
        label: "Aparência",
        optional: true,
        state: stepState(5),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps -- stepState só depende de `stage`
    [
      contextLabel,
      originRow.name,
      stage,
      typeLabel,
      originLabel,
      formatLabel,
      form.selectedBlockIds.length,
      blocksTotal,
    ],
  );

  const summary = [
    { label: contextLabel, value: originRow.name },
    { label: "Tipo", value: stage >= 1 ? typeLabel : "—" },
    { label: "Origem", value: stage >= 2 ? originLabel : "—" },
    { label: "Formato", value: stage >= 3 ? formatLabel : "—" },
  ];

  const preview =
    stage >= 1 ? (
      <ReportPreview
        type={form.type}
        format={form.format}
        originName={origin.name}
        primaryColor={
          form.resolvedAppearance.primaryColor || DEFAULT_REPORT_PRIMARY_COLOR
        }
        logoUrl={form.resolvedAppearance.logoUrl}
        showLogo={form.resolvedAppearance.showLogo}
        tableTheme={form.resolvedAppearance.tableTheme}
        blocks={form.blocks}
        selectedBlockIds={form.selectedBlockIds}
        topN={form.topN}
      />
    ) : (
      <EmptyStateFallback
        icon={<LuFileSearch size={26} aria-hidden="true" />}
        title={"Prévia do relatório não disponível"}
        description="Escolha o tipo de relatório para ver a prévia."
        size="small"
        variant="boxed"
        centered
      />
    );

  const canGenerate = stage >= LAST_REQUIRED_STEP;
  const footerMessage = canGenerate
    ? form.validationMessage
    : "Conclua os passos até “Conteúdo” para gerar.";

  const renderContinue = (
    visible: boolean,
    onClick: () => void,
    label = "Continuar",
  ) =>
    visible && (
      <div className={styles.stepActions}>
        <Button scheme="primary" variant="filled" size="sm" onClick={onClick}>
          {label}
        </Button>
      </div>
    );

  return (
    <div className={styles.layout}>
      <aside className={styles.stepperColumn}>
        <CreateReportStepper
          steps={steps}
          summary={summary}
          onSelect={scrollToStep}
        />
      </aside>

      <div className={styles.center}>
        <section id={STEP_ANCHOR.event} className={styles.eventStep}>
          <h2 className={styles.eventStepTitle}>0. {contextLabel}</h2>
          <CreateReportOriginRow
            item={originRow}
            trailing={
              <Button
                scheme="neutral"
                variant="outline"
                size="sm"
                disabled={isPending}
                onClick={onChangeOrigin}
              >
                Alterar
              </Button>
            }
          />
        </section>

        {generatedReportId ? (
          <div ref={setGenerationCard}>
            <CreateReportSuccess
              reportId={generatedReportId}
              format={form.format}
              onGenerateAnother={() => setGeneratedReportId(null)}
              onStartOver={onChangeOrigin}
            />
          </div>
        ) : (
          <>
            <ReportPanelStep
              id={STEP_ANCHOR.type}
              active={stage === 0}
              step={1}
              title="Tipo de relatório"
              description="Escolha o tipo de relatório que deseja gerar."
            >
              <ReportTypeSelector
                value={stage >= 1 ? form.type : undefined}
                onChange={handleTypeChange}
                types={contextTypes}
              />
            </ReportPanelStep>

            <ReportPanelStep
              id={STEP_ANCHOR.origin}
              active={stage === 1}
              locked={isLocked(2)}
              step={2}
              title="Filtro de origem"
              description={form.origin.description}
            >
              <ReportOriginSelect
                key={form.type}
                origin={form.origin}
                originName={origin.name}
                options={originOptions.options}
                value={form.originId}
                onChange={handleOriginChange}
                isLoading={originOptions.isLoading}
                isError={originOptions.isError}
              />
              {/* Origem obrigatória avança sozinha ao escolher; a opcional pede confirmação. */}
              {renderContinue(stage === 1 && form.isValid, () => advance(2))}
            </ReportPanelStep>

            <ReportPanelStep
              id={STEP_ANCHOR.format}
              active={stage === 2}
              locked={isLocked(3)}
              step={3}
              title="Formato de exportação"
              description="Escolha o formato do arquivo."
            >
              <ReportFormatSelector
                value={formatChosen ? form.format : undefined}
                onChange={handleFormatChange}
              />
              {renderContinue(stage === 2 && formatChosen, () => advance(3))}
            </ReportPanelStep>

            <ReportPanelStep
              id={STEP_ANCHOR.content}
              active={stage === 3}
              locked={isLocked(4)}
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
              {form.canGroupBy && (
                <ReportGroupByField
                  checked={form.groupBy === "discipline"}
                  onChange={(checked) => form.setGroupBy(checked ? "discipline" : null)}
                />
              )}
              {renderContinue(
                stage === 3,
                () => advance(4),
                "Confirmar conteúdo",
              )}
            </ReportPanelStep>

            <ReportPanelStep
              id={STEP_ANCHOR.appearance}
              active={stage === 4}
              locked={isLocked(5)}
              step={5}
              title="Aparência"
              optional
              collapsible
            >
              <ReportAppearanceFields
                format={form.format}
                eventAppearance={origin.defaultAppearance}
                override={form.appearanceOverride}
                resolved={form.resolvedAppearance}
                hasOverride={form.hasAppearanceOverride}
                onChange={form.updateAppearance}
                onReset={form.resetAppearance}
              />
              {renderContinue(stage === 4, () => advance(5), "Concluir")}
            </ReportPanelStep>

            <div className={styles.actionBar}>
              <ReportPanelFooter
                title={form.title}
                onTitleChange={form.setTitle}
                titlePlaceholder={form.defaultTitle}
                persist={form.persist}
                onPersistChange={form.setPersist}
                restricted={false}
                onSaveAsTemplate={canGenerate ? () => setIsSaveTemplateOpen(true) : undefined}
                onGenerate={() => generate(form.request)}
                isGenerating={isPending}
                validationMessage={footerMessage}
                generateBlockedReason={origin.generateBlockedReason}
                readyMessage="Tudo pronto para gerar."
                onPreview={
                  isLaptopDown ? () => setIsPreviewOpen(true) : undefined
                }
              />
            </div>

            <CreateReportTemplates context={origin.context} onApply={onApplyTemplate} />
          </>
        )}

        <CreateReportRecent />
      </div>

      <aside className={styles.previewColumn}>{preview}</aside>

      <CreateReportPreviewPanel
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
      >
        {preview}
      </CreateReportPreviewPanel>

      <ReportTemplateFloatingPanel
        isOpen={isSaveTemplateOpen}
        onClose={() => setIsSaveTemplateOpen(false)}
        prefill={{ config: initialFromConfig(form.reportConfig) }}
      />
    </div>
  );
};

export default CreateReportWorkspace;
