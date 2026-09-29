import React from "react";
import clsx from "clsx";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ControlTooltipWrapper from "@/shared/mui/components/tooltip/ControlTooltipWrapper";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import styles from "./CollapsibleActionGroup.module.scss";
import { CollapsibleActionGroupProps } from "./types";

// Row de ações de header de seção — em telas <= isMobileLargeDown, os
// botões (que levam label + ícone) não cabem lado a lado, então colapsam
// num único ActionDropdown icon-only em vez de quebrar linha ou espremer o
// texto.
const CollapsibleActionGroup = <T extends string = string>({
  actions,
  leading,
  className,
  dropdownAriaLabel = "Mais ações",
  actionButtonVariant = "ghost",
  actionButtonScheme = "neutral",
}: CollapsibleActionGroupProps<T>) => {
  const { isMobileLargeDown } = useResponsive();
  const visibleActions = actions.filter((action) => !action.hidden);

  if (visibleActions.length === 0) {
    return leading ? <div className={clsx(styles.row, className)}>{leading}</div> : null;
  }

  if (isMobileLargeDown) {
    return (
      <div className={clsx(styles.row, className)}>
        {leading}
        <ActionDropdown<T>
          iconOnly
          label={dropdownAriaLabel}
          buttonVariant={actionButtonVariant}
          buttonScheme={actionButtonScheme}
          dropdownVariant="light"
          showChevron={false}
          actions={visibleActions.map((action) => ({
            label: action.label,
            value: action.value,
            icon: action.icon,
            description: action.tooltip,
            variant: action.scheme === "danger" ? "danger" : "default",
            disabled: action.disabled,
          }))}
          onSelect={(value) =>
            visibleActions.find((action) => action.value === value)?.onClick?.()
          }
        />
      </div>
    );
  }

  return (
    <div className={clsx(styles.row, className)}>
      {leading}
      {visibleActions.map((action) => {
        const button = (
          <Button
            variant={action.variant ?? "outline"}
            scheme={action.scheme ?? "neutral"}
            size="sm"
            leftIcon={action.icon}
            onClick={action.onClick}
            disabled={action.disabled}
          >
            {action.label}
          </Button>
        );

        if (!action.tooltip) return <React.Fragment key={action.value}>{button}</React.Fragment>;

        return (
          <ControlTooltipWrapper key={action.value} title={action.tooltip}>
            <span>{button}</span>
          </ControlTooltipWrapper>
        );
      })}
    </div>
  );
};

export default CollapsibleActionGroup;
