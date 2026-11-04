import React, { useState } from "react";
import clsx from "clsx";
import { nanoid } from "nanoid";
import { OptionItem } from "@/shared/types/components/base-fields.types";
import styles from "./BuilderEditableDropdown.module.scss";
import customStyles from "../_editable-field.module.scss";
import { BuilderEditableDropdownProps } from "./types";
import AddChoiceOptionButton from "../AddChoiceOptionButton";
import SortableChoiceOption from "../SortableChoiceOption";
import BuilderOtherOption, { setAllowOther } from "../BuilderOtherOption";
import { OTHER_DEFAULT_LABEL } from "@/features/form/constants/otherOption.constants";
import SortableContainer from "@/shared/components/utility/drag/SortableContainer";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import RandomizeOptionsFeature from "../../_features/RandomizeOptionsFeature";
import { LuChevronDown } from "react-icons/lu";
const BuilderEditableDropdown: React.FC<BuilderEditableDropdownProps> = ({
  questionId,
  options,
  placeholder = "Selecione uma opção",
  onOptionsChange,
  onPlaceholderChange,
  optionsConfig = {},
  onOptionsConfigChange,
  disabled = false,
  isSelected = false,
  className,
  themeColor = "blue"
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isEditingPlaceholder, setIsEditingPlaceholder] = useState(false);
  const [localPlaceholder, setLocalPlaceholder] = useState(placeholder);
  const {
    hasFeature
  } = useFormContentFeature();
  const hasRandomize = questionId ? hasFeature(questionId, "randomizeOptions") : false;
  const handleAddOption = () => {
    const newOption: OptionItem = {
      id: nanoid(),
      label: `Opção ${options.length + 1}`
    };
    onOptionsChange?.([...options, newOption]);
  };
  const handleRemoveOption = (optionId: string) => {
    if (options.length <= 1) return;
    onOptionsChange?.(options.filter(opt => opt.id !== optionId));
  };
  const handleSaveEdit = (optionId: string, newLabel: string) => {
    onOptionsChange?.(options.map(opt => opt.id === optionId ? {
      ...opt,
      label: newLabel
    } : opt));
    setEditingId(null);
  };
  const handleReorder = (newOptions: OptionItem[]) => {
    onOptionsChange?.(newOptions);
  };
  const handlePlaceholderBlur = () => {
    setIsEditingPlaceholder(false);
    if (localPlaceholder !== placeholder) {
      onPlaceholderChange?.(localPlaceholder);
    }
  };
  if (disabled) {
    return <div className={clsx(styles.dropdownPreview, className)}>
        <select className={styles.selectPreview} disabled>
          <option value="">{placeholder}</option>
          {options.map(option => <option key={option.id} value={option.id}>
              {option.label}
            </option>)}
          {optionsConfig.allowOther && <option value="__other__">{optionsConfig.otherLabel || OTHER_DEFAULT_LABEL}</option>}
        </select>
      </div>;
  }
  return <>
      <div className={clsx(styles.dropdownBuilder, `theme-${themeColor}`, className)}>
        <div className={styles.placeholderSection}>
          {isEditingPlaceholder ? <input id="placeholderInput" type="text" className={clsx(customStyles.customDropdownConfig, customStyles.customConfigEditTextbox, "theme-input-focus",
        // Classe global
        className)} value={localPlaceholder} onChange={e => setLocalPlaceholder(e.target.value)} onBlur={handlePlaceholderBlur} onKeyDown={e => {
          if (e.key === "Enter") handlePlaceholderBlur();
          if (e.key === "Escape") {
            setLocalPlaceholder(placeholder);
            setIsEditingPlaceholder(false);
          }
        }} placeholder="Digite o placeholder" autoFocus /> : <div className={clsx(customStyles.customDropdownConfig, customStyles.customConfigDisplayTextbox, className)} onClick={() => setIsEditingPlaceholder(true)}>
              <span className={customStyles.displayText}>{placeholder}</span>
              <LuChevronDown size={16} color="#666" />
            </div>}
        </div>

        <div className={styles.optionsList}>
          <div className={styles.optionsLabel}>Opções da lista:</div>

          <div className={styles.optionsContainerWrapper}>
            <SortableContainer items={options} onReorder={handleReorder} dragActivationDistance={8} axis="y">
              {options.map((option, index) => <SortableChoiceOption key={option.id} sortableId={option.id} id={option.id} label={option.label} index={index + 1} leadingType="number" isEditing={editingId === option.id} onStartEdit={() => setEditingId(option.id)} onSaveEdit={newLabel => handleSaveEdit(option.id, newLabel)} onCancelEdit={() => setEditingId(null)} onRemove={() => handleRemoveOption(option.id)} showImageButton={true} showRemoveButton={true} removeDisabled={options.length <= 1} themeColor={themeColor} questionId={questionId} />)}
            </SortableContainer>
          </div>

          {optionsConfig.allowOther && onOptionsConfigChange && <BuilderOtherOption optionsConfig={optionsConfig} onOptionsConfigChange={onOptionsConfigChange} leadingType="number" index={options.length + 1} themeColor={themeColor} />}
          <AddChoiceOptionButton leadingType="icon" onClick={handleAddOption} themeColor={themeColor} hasDragging={true} />
          {!optionsConfig.allowOther && onOptionsConfigChange && <AddChoiceOptionButton label={`Adicionar "${OTHER_DEFAULT_LABEL}"`} leadingType="icon" onClick={() => onOptionsConfigChange(setAllowOther(optionsConfig, true))} themeColor={themeColor} hasDragging={true} />}
        </div>
      </div>

      {isSelected && hasRandomize && <RandomizeOptionsFeature themeColor={themeColor} />}
    </>;
};
export default BuilderEditableDropdown;