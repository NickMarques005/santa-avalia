import React from "react";
import { LuFileText } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import HintMessage from "@/shared/components/feedback/message/HintMessage";
import Button from "@/shared/components/controls/toggle/button/Button";
import { REPORT_TYPE_MANDATORY_CONTENT } from "@/features/reports/constants/reportTypeVisuals";
import ReportPanelStep from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportPanelStep";
import ReportTypeSelector from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportTypeSelector";
import ReportFormatSelector from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportFormatSelector";
import ReportBlocksChecklist, {
  BlocksSelectionToggle,
} from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportBlocksChecklist";
import ReportGroupByField from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportGroupByField";
import ReportAppearanceFields from "@/features/reports/components/GenerateReportFloatingPanel/components/ReportAppearanceFields";
import { getTemplateVisibilityBadgeProps } from "@/features/templates/constants/templateVisibility.config";
import {
  REPORT_TEMPLATE_TITLE_MAX_LENGTH,
  useReportTemplateForm,
} from "@/features/templates/hooks/useReportTemplateForm";
import type { TemplateVisibility } from "@/features/templates/types/template-base.types";
import type { ReportTemplateFloatingPanelProps } from "./types";
import { useReportContextTypes } from "@/features/reports/services/useReportCatalog.api";
import styles from "./ReportTemplateFloatingPanel.module.scss";


const VISIBILITY_HINT: Record<TemplateVisibility, string> = {
  personal: "Só você vê e usa este template.",
  shared: "Qualquer usuário do app pode ver e usar este template.",
  global: "Destaque na biblioteca oficial, visível para todos.",
};

interface PanelBodyProps extends ReportTemplateFloatingPanelProps {
  onLockChange: (locked: boolean) => void;
}

// Fica dentro do BaseFloatingPanel, então monta do zero a cada abertura — reseta o formulário sozinho.
const PanelBody: React.FC<PanelBodyProps> = ({ onClose, template, prefill, onSaved, onLockChange }) => {
  const form = useReportTemplateForm({
    template,
    prefill,
    onSaved: (saved) => {
      onSaved?.(saved);
      onClose();
    },
  });
  const { draft } = form;
  const contextTypes = useReportContextTypes(draft.context);

  React.useEffect(() => {
    onLockChange(form.isSubmitting);
  }, [form.isSubmitting, onLockChange]);

  const visibilityOptions = form.visibilityChoices.map((value) => ({
    value,
    label: getTemplateVisibilityBadgeProps(value).label,
  }));

  return (
    <>
      <FloatingPanelHeader
        title={form.isEditing ? "Editar template de relatório" : "Criar template de relatório"}
        subtitle="Salve uma configuração de relatório para gerar de novo em qualquer evento."
        icon={LuFileText}
        onClose={onClose}
      />

      <FloatingPanelContent>
        <div className={styles.sections}>
          <ReportPanelStep step={1} title="Identificação" description="Como o template aparece na biblioteca.">
            <FormInputField
              id="report-template-title"
              value={form.title}
              onChange={(e) => form.setTitle(e.target.value)}
              placeholder="Ex.: Resumo executivo em PDF"
              maxLength={REPORT_TEMPLATE_TITLE_MAX_LENGTH}
              showTitle
              title="Nome"
              required
              theme="default"
              showErrorBalloon={false}
            />
            <FormTextAreaField
              id="report-template-description"
              value={form.description}
              onChange={(e) => form.setDescription(e.target.value)}
              placeholder="Quando usar este template (opcional)"
              rows={3}
              maxLength={2000}
              showCharCount
              showTitle
              label="Descrição"
              theme="default"
            />
            {visibilityOptions.length > 1 ? (
              <PillFilterGroup
                options={visibilityOptions}
                selected={form.visibility}
                onChange={(value) => form.setVisibility(value as TemplateVisibility)}
                hasSlider={false}
              />
            ) : null}
            <HintMessage variant="neutral">{VISIBILITY_HINT[form.visibility]}</HintMessage>
          </ReportPanelStep>

          <ReportPanelStep step={2} title="Tipo de relatório" description="O evento e a origem você escolhe ao usar o template.">
            <ReportTypeSelector value={draft.type} onChange={draft.setType} types={contextTypes} />
          </ReportPanelStep>

          <ReportPanelStep step={3} title="Formato padrão" description="Pode ser trocado na hora de gerar.">
            <ReportFormatSelector value={draft.format} onChange={draft.setFormat} />
          </ReportPanelStep>

          <ReportPanelStep
            step={4}
            title="Conteúdo do relatório"
            description="Selecione as peças que o template inclui."
            headerRight={
              <BlocksSelectionToggle
                selectedCount={draft.selectedBlockIds.length}
                totalCount={draft.availableBlocks.length}
                allSelected={draft.areAllBlocksSelected}
                onToggleAll={draft.toggleAllBlocks}
              />
            }
          >
            <ReportBlocksChecklist
              blocks={draft.blocks}
              selectedIds={draft.selectedBlockIds}
              isBlockDisabled={draft.isBlockDisabled}
              onToggle={draft.toggleBlock}
              topN={draft.topN}
              onTopNChange={draft.setTopN}
              mandatoryContent={REPORT_TYPE_MANDATORY_CONTENT[draft.type]}
            />
            {draft.canGroupBy && (
              <ReportGroupByField
                checked={draft.groupBy === "discipline"}
                onChange={(checked) => draft.setGroupBy(checked ? "discipline" : null)}
              />
            )}
          </ReportPanelStep>

          <ReportPanelStep step={5} title="Aparência" optional collapsible>
            <ReportAppearanceFields
              format={draft.format}
              override={draft.appearanceOverride}
              resolved={draft.appearanceOverride}
              hasOverride={draft.hasAppearanceOverride}
              onChange={draft.updateAppearance}
              onReset={draft.resetAppearance}
            />
          </ReportPanelStep>
        </div>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        {form.validationMessage && <span className={styles.validation}>{form.validationMessage}</span>}
        <Button type="button" scheme="neutral" variant="outline" onClick={onClose} disabled={form.isSubmitting}>
          Cancelar
        </Button>
        <Button
          type="button"
          onClick={form.submit}
          loading={form.isSubmitting}
          disabled={!!form.validationMessage}
        >
          {form.isEditing ? "Salvar alterações" : "Criar template"}
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

// Criar (sem `template`) ou editar (com `template`) um template de relatório. `prefill` semeia um template
// novo a partir de uma configuração existente (ex.: "Salvar como template" do painel de geração).
const ReportTemplateFloatingPanel: React.FC<ReportTemplateFloatingPanelProps> = (props) => {
  const [isLocked, setIsLocked] = React.useState(false);

  return (
    <BaseFloatingPanel
      isOpen={props.isOpen}
      onClose={props.onClose}
      size="md"
      hasOverlay
      overlayDismissible={!isLocked}
      height="min(900px, calc(100vh - 3rem))"
    >
      <PanelBody {...props} onLockChange={setIsLocked} />
    </BaseFloatingPanel>
  );
};

export default ReportTemplateFloatingPanel;
