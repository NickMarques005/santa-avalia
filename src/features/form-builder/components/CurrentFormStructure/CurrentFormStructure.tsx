import { Outlet } from "react-router-dom";
import { CurrentBuildFormProvider } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { FormBuilderThemeProvider } from "@/features/form-builder/contexts/FormBuilderThemeContext";

// Estrutura base do formulário atual compartilhada entre Workspace e Preview
const CurrentFormStructure = () => {
  return (
    <CurrentBuildFormProvider>
      <FormBuilderThemeProvider>
        <Outlet />
      </FormBuilderThemeProvider>
    </CurrentBuildFormProvider>
  );
};

export default CurrentFormStructure;
