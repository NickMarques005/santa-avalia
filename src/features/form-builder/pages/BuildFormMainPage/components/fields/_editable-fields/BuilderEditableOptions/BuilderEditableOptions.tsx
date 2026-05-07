import React, { useState } from "react";
import clsx from "clsx";
import { nanoid } from "nanoid";
import { OptionItem } from "@/shared/types/components/base-fields.types";
import styles from "./BuilderEditableOptions.module.scss";
import { BuilderEditableOptionsProps } from "./types";
import BuilderChoiceOption from "../BuilderChoiceOption";
import AddChoiceOptionButton from "../AddChoiceOptionButton";
import SortableChoiceOption from "../SortableChoiceOption";
import SortableContainer from "@/shared/components/utility/drag/SortableContainer";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import RandomizeOptionsFeature from "../../_features/RandomizeOptionsFeature";

const BuilderEditableOptions: React.FC<BuilderEditableOptionsProps> = ({
  questionId,
  options,
  onOptionsChange,
  type = "radio",
  disabled = false,
  isSelected = false,
  className,
  themeColor = "blue",
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);

  // Hook para verificar features ativas
  const { hasFeature } = useFormContentFeature();
  const hasRandomize = questionId
    ? hasFeature(questionId, "randomizeOptions")
    : false;

  const handleAddOption = () => {
    const newOption: OptionItem = {
      id: nanoid(),
      label: `Opção ${options.length + 1}`,
    };
    onOptionsChange?.([...options, newOption]);
  };

  const handleRemoveOption = (optionId: string) => {
    if (options.length <= 1) return;
    onOptionsChange?.(options.filter((opt) => opt.id !== optionId));
  };

  const handleSaveEdit = (optionId: string, newLabel: string) => {
    onOptionsChange?.(
      options.map((opt) =>
        opt.id === optionId ? { ...opt, label: newLabel } : opt,
      ),
    );
    setEditingId(null);
  };

  const handleReorder = (newOptions: OptionItem[]) => {
    onOptionsChange?.(newOptions);
  };

  // Modo preview (resposta)
  if (disabled) {
    return (
      <div className={clsx(styles.optionsPreview, className)}>
        {options.map((option) => (
          <BuilderChoiceOption
            key={option.id}
            id={option.id}
            label={option.label}
            leadingType={type}
            isEditing={false}
            disabled={true}
            showImageButton={false}
            showRemoveButton={false}
            themeColor={themeColor}
            questionId={questionId}
          />
        ))}
      </div>
    );
  }

  // Modo builder (edição)
  return (
    <div className={clsx(styles.optionsShell, className)}>
      {isSelected && hasRandomize && (
        <RandomizeOptionsFeature themeColor={themeColor} />
      )}
      <div className={clsx(styles.optionsBuilder, className)}>
        <div className={styles.optionsContainerWrapper}>
          <SortableContainer
            items={options}
            onReorder={handleReorder}
            dragActivationDistance={8}
          >
            {options.map((option) => (
              <SortableChoiceOption
                key={option.id}
                sortableId={option.id}
                id={option.id}
                label={option.label}
                leadingType={type}
                isEditing={editingId === option.id}
                onStartEdit={() => setEditingId(option.id)}
                onSaveEdit={(newLabel) => handleSaveEdit(option.id, newLabel)}
                onCancelEdit={() => setEditingId(null)}
                onRemove={() => handleRemoveOption(option.id)}
                showImageButton={true}
                showRemoveButton={true}
                removeDisabled={options.length <= 1}
                themeColor={themeColor}
                questionId={questionId}
              />
            ))}
          </SortableContainer>
        </div>

        <AddChoiceOptionButton
          leadingType={type}
          onClick={handleAddOption}
          themeColor={themeColor}
        />
      </div>
    </div>
  );
};

export default BuilderEditableOptions;
