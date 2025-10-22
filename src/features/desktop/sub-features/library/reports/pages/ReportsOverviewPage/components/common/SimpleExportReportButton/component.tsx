import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { SimpleExportReportButtonProps } from "./types";
import styles from "./SimpleExportReportButton.module.scss";

const SimpleExportReportButton = ({ onClick }: SimpleExportReportButtonProps) => {
  return (
    <SecondaryButton
      text="Exportar"
      variant="outlined"
      onClick={onClick}
      iconLeftName="FaFileExport"
      className={styles.simpleExportButton}
    />
  );
};

export default SimpleExportReportButton;