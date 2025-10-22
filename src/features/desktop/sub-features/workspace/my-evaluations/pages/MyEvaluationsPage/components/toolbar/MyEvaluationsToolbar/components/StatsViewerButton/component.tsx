import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { StatsViewerButtonProps } from "./types";

const StatsViewerButton = ({
    handleOpenStatsViewer
}: StatsViewerButtonProps) => {

  return (
    <SecondaryButton
      onClick={handleOpenStatsViewer}
      text="Estatísticas"
      iconLeftName={"FaChartBar"}
      variant="simple"
    />
  );
};

export default StatsViewerButton;
