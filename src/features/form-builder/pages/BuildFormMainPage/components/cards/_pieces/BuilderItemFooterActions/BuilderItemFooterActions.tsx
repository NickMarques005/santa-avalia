import React from "react";
import clsx from "clsx";
import styles from "./BuilderItemFooterActions.module.scss";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ToggleActionDropdown from "@/shared/components/overlay/dropdown/ToggleActionDropdown/ToggleActionDropdown";
import {
  getRequiredAriaLabel,
  getRequiredIcon,
  getRequiredTitle,
} from "@/features/form-builder/helpers/question/requiredQuestionHelpers";
import { BuilderItemFooterActionsProps } from "./types";
import QuestionWeightFooter from "../../../scoring/QuestionWeightFooter";
import {
  LuAsterisk,
  LuChevronDown,
  LuChevronUp,
  LuCopyPlus,
  LuTrash2,
} from "react-icons/lu";
import { IconType } from "react-icons";

const BuilderItemFooterActions: React.FC<BuilderItemFooterActionsProps> = ({
  sectionId,
  itemId,
  itemType,
  questionType,
  isCollapsed,
  showRequiredButton = false,
  isRequired = false,
  availableFeatures = [],
  activeFeatures = [],
  onToggleCollapse,
  onDuplicate,
  onDelete,
  onToggleRequired,
  onToggleFeature,
  themeColor = "blue",
}) => {
  const RequiredIcon: IconType =
    showRequiredButton && questionType
      ? getRequiredIcon(questionType)
      : LuAsterisk;
  const requiredTitle =
    showRequiredButton && questionType
      ? getRequiredTitle(questionType, isRequired)
      : "";
  const requiredAriaLabel =
    showRequiredButton && questionType
      ? getRequiredAriaLabel(questionType, isRequired)
      : "";
  const hasFeatures = availableFeatures.length > 0;
  const isQuestion = itemType === "question";

  // Renderiza QuestionWeightFooter apenas se for questão
  const shouldShowWeightFooter = !!sectionId && !!isQuestion && !!questionType;
  console.log("SectionId: ", sectionId);
  console.log("ItemId: ", itemId);
  console.log("ItemType: ", itemType);
  console.log("QuestionType: ", questionType);
  return (
    <div className={styles.footer}>
      <div className={styles.actions}>
        <IconToggleButton
          icon={isCollapsed ? LuChevronUp : LuChevronDown}
          iconSize={18}
          ariaLabel={isCollapsed ? "Abrir item" : "Fechar item"}
          title={isCollapsed ? "Abrir item" : "Fechar item"}
          variant="filled"
          scheme="white"
          size="sm"
          active={isCollapsed}
          onClick={onToggleCollapse}
        />

        <IconToggleButton
          icon={LuCopyPlus}
          iconSize={18}
          ariaLabel="Duplicar item"
          title="Duplicar item"
          variant="filled"
          scheme="white"
          size="sm"
          onClick={onDuplicate}
        />

        {showRequiredButton && onToggleRequired && (
          <IconToggleButton
            icon={RequiredIcon}
            iconSize={18}
            ariaLabel={requiredAriaLabel}
            active={isRequired}
            className={clsx(isRequired && "theme-required-btn")}
            onClick={onToggleRequired}
            variant="filled"
            scheme="white"
            size="sm"
            radius="circle"
            title={requiredTitle}
          />
        )}

        <IconToggleButton
          icon={LuTrash2}
          iconSize={18}
          ariaLabel="Remover item"
          title="Remover item"
          variant="outline"
          scheme="danger"
          size="sm"
          onClick={onDelete}
        />

        {hasFeatures && onToggleFeature && (
          <div onClick={(e) => e.stopPropagation()}>
            <ToggleActionDropdown
              iconSize={18}
              actions={availableFeatures}
              activeActions={activeFeatures}
              onToggle={onToggleFeature}
              variant="toggle-icon-simple"
              ariaLabel="Mais opções"
              radius="circle"
              dropdownMaxWidth={300}
              dropdownClassName={clsx(themeColor && `theme-${themeColor}`)}
              dropdownOptionActiveClassName={clsx(
                "theme-dropdown-option-active",
              )}
            />
          </div>
        )}
      </div>

      {/* Question Weight Footer - aparece apenas para questões */}
      {shouldShowWeightFooter && (
        <QuestionWeightFooter
          sectionId={sectionId}
          questionId={itemId}
          questionType={questionType}
          themeColor={themeColor}
        />
      )}
    </div>
  );
};

export default BuilderItemFooterActions;
