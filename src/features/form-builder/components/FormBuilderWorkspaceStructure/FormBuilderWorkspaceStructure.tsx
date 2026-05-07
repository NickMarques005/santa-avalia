import { FormPopoversProvider } from "../../contexts/FormPopoversContext";
import FormBuilderWorkspaceLayout from "./layout";
import BuilderWorkspaceProviderGroup from "../../contexts/BuilderWorkspaceProviderGroup";

const FormBuilderWorkspaceStructure = () => {
  return (
    <FormPopoversProvider>
      <BuilderWorkspaceProviderGroup>
        <FormBuilderWorkspaceLayout />
      </BuilderWorkspaceProviderGroup>
    </FormPopoversProvider>
  );
};

export default FormBuilderWorkspaceStructure;
