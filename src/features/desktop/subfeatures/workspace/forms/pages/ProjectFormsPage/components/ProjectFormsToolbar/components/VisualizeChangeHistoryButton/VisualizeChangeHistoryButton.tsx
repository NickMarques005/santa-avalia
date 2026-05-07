import Button from "@/shared/components/controls/toggle/button/Button";
import { VisualizeChangeHistoryButtonProps } from "./types";
import { LuHistory } from "react-icons/lu";

const VisualizeChangeHistoryButton = ({
  onClick,
}: VisualizeChangeHistoryButtonProps) => {
  return (
    <Button
      scheme="neutral"
      variant="outline"
      leftIcon={LuHistory}
      onClick={onClick}
    >
      Visualizar Histórico
    </Button>
  );
};

export default VisualizeChangeHistoryButton;
