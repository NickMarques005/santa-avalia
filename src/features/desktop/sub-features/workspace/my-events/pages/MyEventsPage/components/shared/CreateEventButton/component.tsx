import WithRolePermission from "@/features/permission/components/WithRolePermission";
import { CreateEventButtonProps } from "./types";
import ActionButton from "@/shared/components/toggle/button/ActionButton";
import styles from "./CreateEventButton.module.scss";

const CreateEventButton = ({
    onClick,
    iconSize,
    style
}: CreateEventButtonProps) => {
  return (
    <WithRolePermission permission="CREATE_EVENT">
      <ActionButton
        nameIcon="FaPlus"
        content="Criar Evento"
        onClick={onClick}
        variant="default"
        style={style}
        iconSize={iconSize}
        className={styles.actionCreateEventButton}
      />
    </WithRolePermission>
  );
};

export default CreateEventButton;