import Button from "@/shared/components/controls/toggle/button/Button";
import WithRolePermission from "@/features/permission/components/WithRolePermission";
import { CreateEventButtonProps } from "./types";
import styles from "./CreateEventButton.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ComponentFixedWrapper from "@/shared/components/composition/wrapper/ComponentFixedWrapper";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { LuPlus } from "react-icons/lu";

const CreateEventButton = ({ onClick, style }: CreateEventButtonProps) => {
  const { isMobileLargeDown } = useResponsive();
  return (
    <WithRolePermission permission="CREATE_EVENT">
      {isMobileLargeDown ? (
        <ComponentFixedWrapper position="bottom-right">
          <IconToggleButton
            icon={LuPlus}
            ariaLabel={"Criar Evento"}
            title={"Criação de Evento"}
            onClick={onClick}
            size="xl"
            variant="filled"
            scheme={"action"}
            iconSize={22}
          />
        </ComponentFixedWrapper>
      ) : (
        <Button
          scheme="action"
          leftIcon={LuPlus}
          onClick={onClick}
          style={style}
          className={styles.actionCreateEventButton}
        >
          Criar Evento
        </Button>
      )}
    </WithRolePermission>
  );
};

export default CreateEventButton;
