import React from "react";
import styles from "./FormActionToolbar.module.scss";
import { useFormToolbarActions } from "@/features/form-builder/contexts/FormToolbarActionsContext";
import ActionToolbarItem from "./components/ActionToolbarItem";
import { FormActionToolbarProps } from "./types";

const FormActionToolbar: React.FC<FormActionToolbarProps> = ({
  isMobile = false,
}) => {
  const { actions, handleAction, isActionDisabled } = useFormToolbarActions();

  return (
    <div
      className={`${styles.toolbar} ${isMobile ? styles.toolbarMobile : ""}`}
    >
      {actions.map((action) => (
        <ActionToolbarItem
          key={action.id}
          icon={action.icon}
          label={action.label}
          onClick={() => handleAction(action.id)}
          disabled={isActionDisabled(action.id)}
          title={action.description}
        />
      ))}
    </div>
  );
};

export default FormActionToolbar;
