import { FC, useEffect, useState } from "react";
import { FormTemplate } from "@/shared/types/features/form/form.types";
import { mockTemplateForms } from "@/shared/mocks/templateFormsMockData";
import BuilderFormTemplateGrid from "./components/BuilderFormTemplateGrid";
import styles from "./BuildFormTemplatesPage.module.scss";
import BuildFormTemplatesHeader from "./components/BuildFormTemplatesHeader";

const BuildFormTemplatesPage: FC = () => {
  const [templates, setTemplates] = useState<FormTemplate[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTemplates = async () => {
      setIsLoading(true);

      // Simula delay de rede
      await new Promise((resolve) => setTimeout(resolve, 800));

      setTemplates(mockTemplateForms);
      setIsLoading(false);
    };

    fetchTemplates();
  }, []);

  return (
    <div className={styles.container}>
      <BuildFormTemplatesHeader />

      <div className={styles.content}>
        <BuilderFormTemplateGrid
          formTemplates={templates}
          initialLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default BuildFormTemplatesPage;
