import Button from "@/shared/components/controls/toggle/button/Button";
import { CreateFormButtonProps } from "./types";
import { LuPlus } from "react-icons/lu";

const CreateFormButton = ({ onClick }: CreateFormButtonProps) => (
  <Button leftIcon={LuPlus} onClick={onClick}>
    Criar Formulário
  </Button>
);

export default CreateFormButton;
