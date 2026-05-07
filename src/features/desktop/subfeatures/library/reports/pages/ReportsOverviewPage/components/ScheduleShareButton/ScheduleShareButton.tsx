import React from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import { ScheduleShareButtonProps } from "./types";
import { LuClock } from "react-icons/lu";

const ScheduleShareButton: React.FC<ScheduleShareButtonProps> = ({
  onClick,
}) => {
  return (
    <Button
      onClick={onClick}
      leftIcon={LuClock}
      variant={"outline"}
      scheme={"primary"}
    >
      Agendar / Compartilhar
    </Button>
  );
};

export default ScheduleShareButton;
