import React, { useMemo, useState } from "react";
import clsx from "clsx";
import { LuX } from "react-icons/lu";
import FieldGroup from "@/shared/components/composition/group/FieldGroup";
import BaseInputField from "@/shared/components/controls/input/BaseInputField";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import PillSelectGroup from "@/shared/components/controls/toggle/group/PillSelectGroup";
import { PillSelectOption } from "@/shared/components/controls/toggle/group/PillSelectGroup/types";
import { TemplateVisibility } from "@/features/templates/types/template-base.types";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { TemplateSettingsSectionProps } from "./types";
import styles from "./TemplateSettingsSection.module.scss";

const VISIBILITY_LABELS: Record<TemplateVisibility, string> = {
  personal: "Pessoal",
  shared: "Compartilhado",
  global: "Global",
};

const TemplateSettingsSection: React.FC<TemplateSettingsSectionProps> = ({
  visibility,
  visibilityDraft,
  onVisibilityChange,
  tags,
  onTagsChange,
  isEditableByOthers,
  onIsEditableByOthersChange,
  usageCount,
  lastUsedAt,
  canEditSettings,
  canPromoteToShared,
  canPromoteToGlobal,
  className,
}) => {
  const [tagDraft, setTagDraft] = useState("");

  // Promoção é monotônica e sem volta (personal -> shared -> global) — cada
  // pill só fica selecionável se já for o nível atual do template ou se o
  // usuário tiver permissão pra promover pra ele (canPromoteToShared/Global,
  // calculados a partir de `visibility`, nunca de `visibilityDraft`).
  const visibilityOptions = useMemo<PillSelectOption<TemplateVisibility>[]>(
    () => [
      { value: "personal", label: VISIBILITY_LABELS.personal, disabled: visibility !== "personal" },
      {
        value: "shared",
        label: VISIBILITY_LABELS.shared,
        disabled: visibility !== "shared" && !canPromoteToShared,
      },
      {
        value: "global",
        label: VISIBILITY_LABELS.global,
        disabled: visibility !== "global" && !canPromoteToGlobal,
      },
    ],
    [visibility, canPromoteToShared, canPromoteToGlobal],
  );

  const addTag = () => {
    const value = tagDraft.trim();
    if (!value || tags.includes(value)) {
      setTagDraft("");
      return;
    }
    onTagsChange([...tags, value]);
    setTagDraft("");
  };

  const removeTag = (tag: string) => {
    onTagsChange(tags.filter((t) => t !== tag));
  };

  return (
    <div className={clsx(styles.section, className)}>
      <FieldGroup label="Visibilidade">
        <PillSelectGroup<TemplateVisibility>
          name="Visibilidade do template"
          options={visibilityOptions}
          value={visibilityDraft}
          onChange={onVisibilityChange}
          size="sm"
        />
      </FieldGroup>

      <FieldGroup label="Tags" htmlFor="template-settings-tag-input">
        <div className={styles.tagsList}>
          {tags.map((tag) => (
            <span key={tag} className={styles.tagChip}>
              {tag}
              {canEditSettings && (
                <button
                  type="button"
                  className={styles.tagRemove}
                  onClick={() => removeTag(tag)}
                  aria-label={`Remover tag ${tag}`}
                >
                  <LuX size={11} />
                </button>
              )}
            </span>
          ))}
          {tags.length === 0 && (
            <span className={styles.emptyHint}>Nenhuma tag</span>
          )}
        </div>
        {canEditSettings && (
          <BaseInputField
            id="template-settings-tag-input"
            value={tagDraft}
            placeholder="Adicionar tag e pressionar Enter"
            onChange={(e) => setTagDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addTag();
              }
            }}
          />
        )}
      </FieldGroup>

      <FieldGroup>
        <label
          className={styles.checkboxRow}
          htmlFor="template-settings-editable-others"
        >
          <DefaultCheckbox
            id="template-settings-editable-others"
            checked={isEditableByOthers}
            disabled={!canEditSettings}
            onChange={onIsEditableByOthersChange}
            color={"#e43434"}
          />
          <span>Permitir que outros usuários editem este template</span>
        </label>
      </FieldGroup>

      <div className={styles.statsRow}>
        <div className={styles.statItem}>
          <span className={styles.statValue}>{usageCount}</span>
          <span className={styles.statLabel}>
            uso{usageCount === 1 ? "" : "s"}
          </span>
        </div>
        {lastUsedAt && (
          <div className={styles.statItem}>
            <span className={styles.statValue}>
              {formatDateCompactLabel(lastUsedAt)}
            </span>
            <span className={styles.statLabel}>último uso</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TemplateSettingsSection;
