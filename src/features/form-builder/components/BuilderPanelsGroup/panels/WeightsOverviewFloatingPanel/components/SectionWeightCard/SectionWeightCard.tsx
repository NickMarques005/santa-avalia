import React from "react";
import clsx from "clsx";
import { TbSection, TbEqual, TbLockOpen2 } from "react-icons/tb";
import { LuCrosshair } from "react-icons/lu";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ControlTooltipWrapper from "@/shared/mui/components/tooltip/ControlTooltipWrapper";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import { getThemeGradient } from "@/features/form-builder/constants/form.theme.map.gradient";
import { formatPoints } from "@/shared/utils/points/formatPoints";
import { canQuestionHaveWeight } from "@/shared/lib/scoring/compability";
import { isFormQuestion } from "@/features/form/types/form-content.types";
import { SectionWeightCardProps } from "./types";
import styles from "./SectionWeightCard.module.scss";

type SectionCardAction = "navigate" | "distribute" | "reset-lock";

const SectionWeightCard: React.FC<SectionWeightCardProps> = ({
  section,
  themeColor = "blue",
  hasManualLock,
  onToggle,
  onPercentageChange,
  onNavigate,
  onDistributeQuestionsEqually,
  onClearManualLock,
}) => {
  const isEnabled = section.weight?.enabled ?? false;
  const percentage = section.weight?.percentage ?? 0;
  const maxPoints = section.weight?.maxPoints ?? 0;
  const resolvedColor = getThemeColor(themeColor);
  const gradient = getThemeGradient(themeColor);

  const questionsCount = section.content.filter(
    (item) => isFormQuestion(item) && canQuestionHaveWeight(item.questionType),
  ).length;

  const actions: ActionDropdownOption<SectionCardAction>[] = [
    { label: "Navegar até a seção", value: "navigate", icon: LuCrosshair },
    {
      label: "Distribuir pesos das questões igualmente",
      value: "distribute",
      icon: TbEqual,
      disabled: !isEnabled || questionsCount === 0,
    },
    {
      label: "Resetar peso manual",
      value: "reset-lock",
      icon: TbLockOpen2,
      disabled: !hasManualLock,
    },
  ];

  const handleSelect = (value: SectionCardAction) => {
    if (value === "navigate") onNavigate();
    if (value === "distribute") onDistributeQuestionsEqually();
    if (value === "reset-lock") onClearManualLock();
  };

  return (
    <div
      className={clsx(styles.card, !isEnabled && styles.disabled)}
      style={{ "--theme-color": resolvedColor } as React.CSSProperties}
    >
      <div className={styles.mainRow}>
        <div className={styles.iconWrap}>
          <TbSection />
        </div>

        <div className={styles.info}>
          <span className={styles.name}>{section.title || "Seção sem título"}</span>
          <span className={styles.meta}>
            {questionsCount} {questionsCount === 1 ? "questão" : "questões"}
          </span>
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
            <ControlTooltipWrapper title="Peso percentual desta seção dentro da nota total do formulário">
              <div className={styles.percentInput}>
                <FormInputField
                  id={`weights-overview-section-${section.id}`}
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
          ariaLabel={`Ações da seção ${section.title || ""}`}
          showChevron={false}
          buttonVariant="ghost"
          buttonScheme="neutral"
        />
      </div>
    </div>
  );
};

export default SectionWeightCard;
