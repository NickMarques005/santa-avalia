import React from "react";
import { LuMinus, LuPlus } from "react-icons/lu";
import styles from "./ReportBlocksChecklist.module.scss";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import HintMessage from "@/shared/components/feedback/message/HintMessage";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import { REPORT_BLOCK_ICON } from "../../constants/generateReportPanel.constants";
import type { ReportBlockDefinition } from "@/features/reports/types/report.types";

interface ReportBlocksChecklistProps {
  blocks: ReportBlockDefinition[];
  selectedIds: string[];
  isBlockDisabled: (block: ReportBlockDefinition) => boolean;
  onToggle: (blockId: string) => void;
  topN: number;
  onTopNChange: (value: number) => void;
  mandatoryContent: string;
}

// Passo 4 — peças opcionais do tipo escolhido (RDN §2). O bloco parametrizado
// (`top_n_highlight`) ganha um stepper logo abaixo enquanto está ligado.
const ReportBlocksChecklist: React.FC<ReportBlocksChecklistProps> = ({
  blocks,
  selectedIds,
  isBlockDisabled,
  onToggle,
  topN,
  onTopNChange,
  mandatoryContent,
}) => (
  <div className={styles.wrapper}>
    <HintMessage variant="neutral">
      <strong>Sempre incluído:</strong> {mandatoryContent}.
    </HintMessage>

    <div className={styles.list}>
      {blocks.map((block) => {
        const disabled = isBlockDisabled(block);
        const checked = !disabled && selectedIds.includes(block.id);
        const param = block.param;

        return (
          <React.Fragment key={block.id}>
            <CheckboxRow
              id={`report-block-${block.id}`}
              label={block.label}
              description={disabled ? "Indisponível em CSV — gráficos ficam de fora." : block.description}
              checked={checked}
              disabled={disabled}
              onChange={() => onToggle(block.id)}
              avatarFallbackIcon={REPORT_BLOCK_ICON[block.id]}
            />

            {param && checked && (
              <div className={styles.param}>
                <span className={styles.paramLabel}>Quantidade de projetos em destaque</span>
                <div className={styles.stepper}>
                  <IconToggleButton
                    icon={LuMinus}
                    iconSize={14}
                    ariaLabel="Diminuir quantidade"
                    size="xs"
                    radius="circle"
                    variant="outline"
                    scheme="neutral"
                    disabled={topN <= param.min}
                    onClick={() => onTopNChange(topN - 1)}
                  />
                  <span className={styles.paramValue} aria-live="polite">
                    {topN}
                  </span>
                  <IconToggleButton
                    icon={LuPlus}
                    iconSize={14}
                    ariaLabel="Aumentar quantidade"
                    size="xs"
                    radius="circle"
                    variant="outline"
                    scheme="neutral"
                    disabled={topN >= param.max}
                    onClick={() => onTopNChange(topN + 1)}
                  />
                </div>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  </div>
);

export const BlocksSelectionToggle: React.FC<{
  selectedCount: number;
  totalCount: number;
  allSelected: boolean;
  onToggleAll: () => void;
}> = ({ selectedCount, totalCount, allSelected, onToggleAll }) => (
  <div className={styles.counter}>
    <span className={styles.counterText}>
      {selectedCount} de {totalCount} selecionadas
    </span>
    <Button scheme="neutral" variant="ghost" size="xs" onClick={onToggleAll}>
      {allSelected ? "Limpar seleção" : "Selecionar todas"}
    </Button>
  </div>
);

export default ReportBlocksChecklist;
