import React from "react";
import clsx from "clsx";
import { LuFileText, LuRotateCcw, LuTrash2 } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import { daysUntilPurge, formatPurgeIn, formatRemovedAgo } from "@/shared/utils/date/formatTrashRetention";
import type { FormBinItem } from "@/features/form/types/formBin.types";
import styles from "./FormBinCard.module.scss";

// Falta pouco para a purga automática: a faixa fica vermelha
const URGENT_DAYS = 7;

interface FormBinCardProps {
  item: FormBinItem;
  selectionMode?: boolean;
  isSelected?: boolean;
  isPending?: boolean;
  onToggleSelect?: (id: string) => void;
  onRestore: (item: FormBinItem) => void;
  onPermanentDelete: (item: FormBinItem) => void;
}

const purgeLabel = (trashExpiresAt: string | null) =>
  trashExpiresAt ? `exclusão definitiva ${formatPurgeIn(trashExpiresAt)}` : "prazo de exclusão ainda não definido";

const FormBinCard: React.FC<FormBinCardProps> = ({
  item,
  selectionMode = false,
  isSelected = false,
  isPending = false,
  onToggleSelect,
  onRestore,
  onPermanentDelete,
}) => {
  const isUrgent = !!item.trashExpiresAt && daysUntilPurge(item.trashExpiresAt) <= URGENT_DAYS;

  return (
    <article
      className={clsx(styles.card, selectionMode && styles.selectable, isSelected && styles.selected, isPending && styles.pending)}
      onClick={selectionMode ? () => onToggleSelect?.(item.id) : undefined}
      role={selectionMode ? "button" : undefined}
      aria-pressed={selectionMode ? isSelected : undefined}
    >
      <div className={clsx(styles.banner, isUrgent && styles.urgent)}>
        <LuTrash2 size={14} aria-hidden />
        <span>
          Movido para a lixeira {item.deletedAt ? formatRemovedAgo(item.deletedAt) : ""}
          {item.deletedBy ? ` por ${item.deletedBy.name}` : ""} · {purgeLabel(item.trashExpiresAt)}
        </span>
      </div>

      <div className={styles.body}>
        {selectionMode && (
          <div className={styles.checkbox} onClick={(event) => event.stopPropagation()}>
            <DefaultCheckbox
              checked={isSelected}
              onChange={() => onToggleSelect?.(item.id)}
              ariaLabel={`Selecionar formulário ${item.title}`}
              color="#e81a1a"
            />
          </div>
        )}

        {item.formSnapshotUrl ? (
          <img className={styles.thumbnail} src={item.formSnapshotUrl} alt="" aria-hidden loading="lazy" />
        ) : (
          <IconTile icon={LuFileText} size={44} color="#c42a3c" />
        )}

        <div className={styles.info}>
          <h3 className={styles.title} title={item.title}>
            {item.title}
          </h3>
          <p className={styles.line}>{item.description || "Sem descrição"}</p>
          <span className={styles.restoreHint}>Ao restaurar, volta como rascunho e sem vínculos com projetos.</span>
        </div>

        {!selectionMode && (
          <div className={styles.actions} onClick={(event) => event.stopPropagation()}>
            <Button variant="outline" scheme="neutral" size="sm" leftIcon={LuRotateCcw} onClick={() => onRestore(item)}>
              Restaurar
            </Button>
            <Button variant="outline" scheme="danger" size="sm" onClick={() => onPermanentDelete(item)}>
              Excluir definitivamente
            </Button>
          </div>
        )}
      </div>
    </article>
  );
};

export default FormBinCard;
