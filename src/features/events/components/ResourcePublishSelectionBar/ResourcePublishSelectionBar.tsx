import React from "react";
import { LuGlobe } from "react-icons/lu";
import { TiDelete } from "react-icons/ti";
import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./ResourcePublishSelectionBar.module.scss";

interface ResourcePublishSelectionBarProps {
  /** "projeto"/"projetos" | "formulário"/"formulários" */
  singularLabel: string;
  pluralLabel: string;
  selectedCount: number;
  /** Quantos itens da página estão aptos a publicar (os únicos selecionáveis). */
  selectableCount: number;
  isPublishing?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

// Barra do modo "publicar vários" — mesma posição/forma da barra de arquivar/excluir, mas dedicada à
// publicação. Deixa explícito que só itens aptos são selecionáveis (e quantos são, na página).
const ResourcePublishSelectionBar: React.FC<ResourcePublishSelectionBarProps> = ({
  singularLabel,
  pluralLabel,
  selectedCount,
  selectableCount,
  isPublishing = false,
  onConfirm,
  onCancel,
}) => {
  const noun = selectedCount === 1 ? singularLabel : pluralLabel;

  return (
    <div className={styles.row}>
      <div className={styles.summary}>
        <span className={styles.count}>
          {selectedCount > 0
            ? `${selectedCount} ${noun} para publicar`
            : `Selecione ${pluralLabel} para publicar`}
        </span>
        <span className={styles.hint}>
          {selectableCount === 0
            ? `Nenhum ${singularLabel} apto a publicar nesta página`
            : `${selectableCount} apto${selectableCount === 1 ? "" : "s"} nesta página`}
        </span>
        <Button
          variant="filled"
          scheme="primary"
          size="sm"
          leftIcon={LuGlobe}
          disabled={selectedCount === 0}
          loading={isPublishing}
          onClick={onConfirm}
        >
          {selectedCount > 0 ? `Publicar (${selectedCount})` : "Publicar"}
        </Button>
        <Button
          variant="glass"
          scheme="primary"
          size="sm"
          rightIcon={TiDelete}
          disabled={isPublishing}
          onClick={onCancel}
        >
          Cancelar
        </Button>
      </div>
    </div>
  );
};

export default ResourcePublishSelectionBar;
