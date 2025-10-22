import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton/component";
import styles from "./VisualizeChangeHistoryButton.module.scss";
import { VisualizeChangeHistoryButtonProps } from "./types";

const VisualizeChangeHistoryButton = ({ onClick }: VisualizeChangeHistoryButtonProps) => {
    return (
        <SecondaryButton
            text="Visualizar Histórico"
            variant="simple"
            onClick={onClick}
            iconLeftName={"LuHistory"}
            className={styles.changeHistoryButton}
        />
    );
};

export default VisualizeChangeHistoryButton;