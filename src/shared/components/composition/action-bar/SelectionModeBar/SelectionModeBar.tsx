import React from "react";
import type { IconType } from "react-icons";
import { TiDelete } from "react-icons/ti";
import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./SelectionModeBar.module.scss";

interface SelectionModeBarProps {
  // "formulário"/"formulários", "projeto"/"projetos"
  singularLabel: string;
  pluralLabel: string;
  // Verbo no infinitivo para os textos ("publicar", "desarquivar")
  actionVerb: string;
  // Rótulo do botão ("Publicar", "Desarquivar")
  actionLabel: string;
  actionIcon: IconType;
  selectedCount: number;
  selectableCount: number;
  isRunning?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

// Barra de um modo de seleção em lote: mesma posição/forma da barra de arquivar/excluir, mas dedicada a uma
// ação. Deixa explícito que só itens aptos são marcáveis (e quantos são, na página).
const SelectionModeBar: React.FC<SelectionModeBarProps> = ({
  singularLabel,
  pluralLabel,
  actionVerb,
  actionLabel,
  actionIcon,
  selectedCount,
  selectableCount,
  isRunning = false,
  onConfirm,
  onCancel,
}) => {
  const noun = selectedCount === 1 ? singularLabel : pluralLabel;

  return (
    <div className={styles.row}>
      <div className={styles.summary}>
        <span className={styles.count}>
          {selectedCount > 0 ? `${selectedCount} ${noun} para ${actionVerb}` : `Selecione ${pluralLabel} para ${actionVerb}`}
        </span>
        <span className={styles.hint}>
          {selectableCount === 0
            ? `Nada para ${actionVerb} nesta página`
            : `${selectableCount} disponíve${selectableCount === 1 ? "l" : "is"} nesta página`}
        </span>
        <Button
          variant="filled"
          scheme="primary"
          size="sm"
          leftIcon={actionIcon}
          disabled={selectedCount === 0}
          loading={isRunning}
          onClick={onConfirm}
        >
          {selectedCount > 0 ? `${actionLabel} (${selectedCount})` : actionLabel}
        </Button>
        <Button variant="glass" scheme="primary" size="sm" rightIcon={TiDelete} disabled={isRunning} onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </div>
  );
};

export default SelectionModeBar;
