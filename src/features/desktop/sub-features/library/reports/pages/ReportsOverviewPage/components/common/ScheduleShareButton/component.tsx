import React from "react";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";

interface Props {
  onClick: () => void;
}

const ScheduleShareButton: React.FC<Props> = ({ onClick }) => {
  return (
    <SecondaryButton
      onClick={onClick}
      text="Agendar / Compartilhar"
      iconLeftName="FaRegClock"
      variant="outlined"
    />
  );
};

export default ScheduleShareButton;