import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import clsx from "clsx";
import styles from "./ActionsControl.module.scss";
import { ActionsControlProps } from "./types";

const ActionsControl: React.FC<ActionsControlProps> = ({
  actions,
  onAction,
  className,
  themeClassName,
}) => {
  return (
    <div className={clsx(styles.actionsRow, className)}>
      {actions.map((action) => (
        <Button
          scheme="neutral"
          variant="ghost"
          leftIcon={action.icon}
          onClick={() => onAction(action.actionKey)}
          size="md"
          radius="pill"
          width="100%"
          className={themeClassName}
        >
          {action.label}
        </Button>
      ))}
    </div>
  );
};

export default ActionsControl;
