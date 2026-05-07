import React from "react";
import clsx from "clsx";
import DefaultRadioButton from "@/shared/components/controls/input/DefaultRadioButton";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import styles from "./AddChoiceOptionButton.module.scss";
import { AddChoiceOptionButtonProps } from "./types";
import { LuPlus } from "react-icons/lu";

const AddChoiceOptionButton: React.FC<AddChoiceOptionButtonProps> = ({
  label = "Adicionar opção",
  leadingType = "icon",
  icon: Icon = LuPlus,
  iconSize = 18,
  controlSize = 20,
  onClick,
  disabled = false,
  customLeading,
  className,
}) => {
  const renderLeading = () => {
    if (customLeading) {
      return customLeading;
    }
    switch (leadingType) {
      case "radio":
        return (
          <DefaultRadioButton checked={false} disabled size={controlSize} />
        );
      case "checkbox":
        return <DefaultCheckbox checked={false} disabled size={controlSize} />;
      case "icon":
        return Icon && <Icon size={iconSize} color="currentColor" />;
      case "none":
        return null;
      default:
        return null;
    }
  };

  return (
    <div className={styles.addOptionContainer}>
      <button
        type="button"
        className={clsx(styles.addOptionBtn, "theme-add-option-btn", className)}
        onClick={onClick}
        disabled={disabled}
      >
        {renderLeading()}
        <span className={styles.addOptionText}>{label}</span>
      </button>
    </div>
  );
};

export default AddChoiceOptionButton;
