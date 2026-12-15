import React from "react";
import styles from "./ReportBlocksChecklist.module.scss";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import HintMessage from "@/shared/components/feedback/message/HintMessage";
import Button from "@/shared/components/controls/toggle/button/Button";
import { REPORT_BLOCK_ICON } from "../../constants/generateReportPanel.constants";
import type { ReportBlockDefinition } from "@/shared/types/report/report.types";

interface ReportBlocksChecklistProps {
  blocks: ReportBlockDefinition[];
  selectedIds: string[];
  isBlockDisabled: (block: ReportBlockDefinition) => boolean;
  onToggle: (blockId: string) => void;
  mandatoryContent: string;
}

// Passo 4 — peças opcionais do tipo escolhido.
const ReportBlocksChecklist: React.FC<ReportBlocksChecklistProps> = ({
  blocks,
  selectedIds,
  isBlockDisabled,
  onToggle,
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

        return (
          <CheckboxRow
            key={block.id}
            id={`report-block-${block.id}`}
            label={block.label}
            description={disabled ? "Indisponível em CSV — gráficos ficam de fora." : block.description}
            checked={checked}
            disabled={disabled}
            onChange={() => onToggle(block.id)}
            avatarFallbackIcon={REPORT_BLOCK_ICON[block.id]}
          />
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
