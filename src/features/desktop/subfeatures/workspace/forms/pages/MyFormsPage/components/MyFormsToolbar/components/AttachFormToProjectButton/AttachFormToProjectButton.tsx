import Button from "@/shared/components/controls/toggle/button/Button";
import { AttachFormToProjectButtonProps } from "./types";
import { LuLink } from "react-icons/lu";

const AttachFormToProjectButton = ({
  onClick,
}: AttachFormToProjectButtonProps) => (
  <Button
    leftIcon={LuLink}
    onClick={onClick}
    variant="filled"
    scheme={"neutral"}
  >
    Anexar ao Projeto
  </Button>
);

export default AttachFormToProjectButton;
