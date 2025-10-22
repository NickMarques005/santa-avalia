import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton/component";
import { SimpleExportEvaluationButtonProps } from "./types";
import styles from "./SimpleExportEvaluationButton.module.scss";

const SimpleExportEvaluationButton = ({ onClick }: SimpleExportEvaluationButtonProps) => {
    return (
        <SecondaryButton
            text="Exportar"
            variant="outlined"
            onClick={onClick}
            iconLeftName={"FaFileExport"}
            className={styles.simpleExportButton}
        />
    );
};

export default SimpleExportEvaluationButton;