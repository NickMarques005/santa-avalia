import { useFormBuilderCollapsingBehavior } from "../../hooks/collapse-expand/useFormBuilderCollapsingBehavior";
import { FormBuilderCollapseContext } from "./FormBuilderCollapseContext";
import { FormBuilderCollapseProviderProps } from "./types";

const FormBuilderCollapseProvider: React.FC<FormBuilderCollapseProviderProps> = ({ children }) => {
  const collapse = useFormBuilderCollapsingBehavior();

  return (
    <FormBuilderCollapseContext.Provider value={collapse}>
      {children}
    </FormBuilderCollapseContext.Provider>
  );
};

export default FormBuilderCollapseProvider;