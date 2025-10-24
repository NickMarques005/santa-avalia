import WithRolePermission from "@/features/permission/components/WithRolePermission";
import { CreateEventButtonProps } from "./types";
import ActionButton from "@/shared/components/toggle/button/ActionButton";
import styles from "./CreateEventButton.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ComponentFixedWrapper from "@/shared/components/fixed/ComponentFixedWrapper";
import IconToggleButton from "@/shared/components/toggle/button/IconToggleButton";

const CreateEventButton = ({
  onClick,
  iconSize,
  style
}: CreateEventButtonProps) => {

  const { isMobileLargeDown } = useResponsive();

  return (
    <WithRolePermission permission="CREATE_EVENT">
      {
        isMobileLargeDown ?
          (
            <ComponentFixedWrapper position="bottom-right">
              <IconToggleButton
                icon="FaPlus"
                ariaLabel={"Criar Evento"}
                title={"Criação de Evento"}
                onClick={onClick}
                size="xl"
                variant="action"
                iconSize={22}
              />
            </ComponentFixedWrapper>
          )
          :
          (
            <ActionButton
              nameIcon="FaPlus"
              content="Criar Evento"
              onClick={onClick}
              variant="action"
              style={style}
              iconSize={iconSize}
              className={styles.actionCreateEventButton}
            />
          )}
    </WithRolePermission>
  );
};

export default CreateEventButton;