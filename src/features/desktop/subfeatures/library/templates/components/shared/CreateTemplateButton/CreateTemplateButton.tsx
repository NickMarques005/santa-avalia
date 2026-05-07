import Button from "@/shared/components/controls/toggle/button/Button";
import { CreateTemplateButtonProps } from "./types";

const CreateTemplateButton = ({
  icon: Icon,
  onCreateTemplate,
}: CreateTemplateButtonProps) => {
  return (
    <Button
      scheme="action"
      leftIcon={Icon}
      onClick={onCreateTemplate}
    >
      Criar template
    </Button>
  );
};

export default CreateTemplateButton;
