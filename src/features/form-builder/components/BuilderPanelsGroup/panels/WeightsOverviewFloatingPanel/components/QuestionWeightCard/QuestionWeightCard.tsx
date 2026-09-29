import React from "react";
import clsx from "clsx";
import { TbLockOpen2 } from "react-icons/tb";
import { LuCrosshair, LuSettings2 } from "react-icons/lu";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ControlTooltipWrapper from "@/shared/mui/components/tooltip/ControlTooltipWrapper";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { getThemeGradient } from "@/features/form-builder/constants/form.theme.map.gradient";
import { formatPoints } from "@/shared/utils/points/formatPoints";
import {
  getContentIcon,
  getContentLabel,
} from "@/features/form-builder/helpers/form/formContent.helper";
import { QuestionWeightCardProps } from "./types";
import styles from "./QuestionWeightCard.module.scss";

type QuestionCardAction = "navigate" | "reset-lock" | "open-editor";

const QuestionWeightCard: React.FC<QuestionWeightCardProps> = ({
  question,
  themeColor = "blue",
  hasManualLock,
  onToggle,
  onPercentageChange,
  onNavigate,
  onClearManualLock,
  editorShortcut,
}) => {
  const isEnabled = question.weight?.enabled ?? false;
  const percentage = question.weight?.percentage ?? 0;
  const maxPoints = question.weight?.maxPoints ?? 0;
  const Icon = getContentIcon(question);
  const gradient = getThemeGradient(themeColor);

  const actions: ActionDropdownOption<QuestionCardAction>[] = [
    { label: "Navegar até a questão", value: "navigate", icon: LuCrosshair },
    ...(editorShortcut
      ? [
          {
            label: editorShortcut.label,
            value: "open-editor" as const,
            icon: LuSettings2,
            disabled: !isEnabled,
          },
        ]
      : []),
    {
      label: "Resetar peso manual",
      value: "reset-lock",
      icon: TbLockOpen2,
      disabled: !hasManualLock,
    },
  ];

  const handleSelect = (value: QuestionCardAction) => {
    if (value === "navigate") onNavigate();
    if (value === "reset-lock") onClearManualLock();
    if (value === "open-editor") editorShortcut?.onOpen();
  };

  return (
    <div className={clsx(styles.card, !isEnabled && styles.disabled)}>
      <div className={styles.mainRow}>
        <div className={styles.iconWrap}>
          <Icon />
        </div>

        <div className={styles.info}>
          <span className={styles.name}>
            {question.question || getContentLabel(question)}
          </span>
          <span className={styles.meta}>{getContentLabel(question)}</span>
        </div>

        <MuiSwitchButton
          checked={isEnabled}
          onChange={(e) => onToggle(e.target.checked)}
          activeGradient={gradient}
          size="small"
        />
      </div>

      <div className={styles.controlsRow}>
        {isEnabled ? (
          <div className={styles.weightControl}>
            <ControlTooltipWrapper title="Peso percentual desta questão dentro da seção">
              <div className={styles.percentInput}>
                <FormInputField
                  id={`weights-overview-question-${question.id}`}
                  type="number"
                  value={percentage}
                  onChange={(e) =>
                    onPercentageChange(
                      Math.max(0, Math.min(100, Number(e.target.value))),
                    )
                  }
                  min={0}
                  max={100}
                  step={0.1}
                  variant="default"
                  theme="form"
                  maxWidth="90px"
                  wrapperClassName="theme-input-focus"
                />
                <span className={styles.percentSign}>%</span>
              </div>
            </ControlTooltipWrapper>
            <span className={styles.points}>{formatPoints(maxPoints)} pts</span>
          </div>
        ) : (
          <span className={styles.disabledLabel}>Sem pontuação</span>
        )}

        <ActionDropdown
          actions={actions}
          onSelect={handleSelect}
          iconSize={18}
          ariaLabel={`Ações da questão ${question.question || ""}`}
          showChevron={false}
          buttonVariant="ghost"
          buttonScheme="neutral"
          dropdownMaxWidth={300}
        />
      </div>
    </div>
  );
};

export default QuestionWeightCard;
