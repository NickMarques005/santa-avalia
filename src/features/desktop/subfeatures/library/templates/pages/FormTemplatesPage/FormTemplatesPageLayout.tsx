import styles from "./FormTemplatesPageLayout.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { mockTemplateForms } from "@/shared/mocks/templateFormsMockData";
import FormTemplatesToolbar from "./components/FormTemplatesToolbar";
import FormTemplatesRenderer from "./components/FormTemplatesRenderer";
import { useFormTemplateControls } from "./hooks/useFormTemplatesControls";
import { useFormTemplateActions } from "./hooks/useFormTemplatesActions";
import { useUser } from "@/app/contexts/global/user/UserContext";

const FormTemplatesLayout = () => {
  const { user } = useUser();
  const { isTabletDown } = useResponsive();
  const { items, sort, ownership } = useFormTemplateControls({
    items: mockTemplateForms,
    userId: user?.id,
  });
  const { handleMenuAction } = useFormTemplateActions();

  return (
    <div className={styles.pageContainer}>
      <FormTemplatesToolbar sort={sort} ownership={ownership} />

      <FormTemplatesRenderer
        formTemplates={items}
        isTabletDown={isTabletDown}
        onMenuAction={handleMenuAction}
      />
    </div>
  );
};

export default FormTemplatesLayout;
