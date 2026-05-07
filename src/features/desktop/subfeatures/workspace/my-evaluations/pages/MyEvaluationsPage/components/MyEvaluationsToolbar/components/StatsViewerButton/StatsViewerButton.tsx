import Button from "@/shared/components/controls/toggle/button/Button";
import { StatsViewerButtonProps } from "./types";
import { LuChartBar } from "react-icons/lu";

const StatsViewerButton = ({
  handleOpenStatsViewer,
}: StatsViewerButtonProps) => {
  return (
    <Button
      scheme="neutral"
      variant="outline"
      leftIcon={LuChartBar}
      onClick={handleOpenStatsViewer}
    >
      Estatísticas
    </Button>
  );
};

export default StatsViewerButton;
