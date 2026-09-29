import { FC, useMemo } from "react";
import { LuArrowLeft, LuLayers, LuListChecks } from "react-icons/lu";
import styles from "./FormTemplateViewHeader.module.scss";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import TemplateBadge from "@/features/templates/components/TemplateBadge";
import FormTemplateViewActionsDropdown from "@/features/templates/components/form/FormTemplateViewActionsDropdown";
import { getTemplateVisibilityBadgeProps } from "@/features/templates/constants/templateVisibility.config";
import { mapFormTemplateToEditFormTemplateItem } from "@/features/templates/helpers/mapFormTemplateToEditFormTemplateItem.helper";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import images from "@/shared/utils/ui/images/images";
import { FormTemplate } from "@/features/templates/types/template-form.types";

interface FormTemplateViewHeaderProps {
  template: FormTemplate;
}

const FormTemplateViewHeader: FC<FormTemplateViewHeaderProps> = ({ template }) => {
  const { navigateBack } = useNavigationHelper();

  const handleBack = () => {
    navigateBack(
      undefined,
      `${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios`,
    );
  };

  const visibilityBadge = getTemplateVisibilityBadgeProps(template.visibility);
  const item = useMemo(() => mapFormTemplateToEditFormTemplateItem(template), [template]);

  return (
    <header className={styles.header}>
      <div className={styles.topSection}>
        <div className={styles.infoContainer}>
          <IconToggleButton
            icon={LuArrowLeft}
            iconSize={20}
            ariaLabel="Voltar"
            title="Voltar"
            onClick={handleBack}
            variant="glass"
            radius="circle"
            size="md"
          />

          <div className={styles.iconBlock}>
            <img
              src={images.form_images.illustrations.generic_form_icon}
              alt="Ícone de template de formulário"
              className={styles.formTitleIcon}
              loading="lazy"
            />
            <TemplateBadge size="xs" variant="solid" className={styles.templateBadge} />
          </div>

          <div className={styles.titleColumn}>
            <h1 className={styles.title}>{template.title}</h1>

            <div className={styles.metaRow}>
              <CustomBadge
                label={visibilityBadge.label}
                color={visibilityBadge.color}
                bgColor={visibilityBadge.bgColor}
                size="sm"
              />
              <span className={styles.statItem}>
                <LuLayers size={13} /> {item.sectionsCount} seções
              </span>
              <span className={styles.statItem}>
                <LuListChecks size={13} /> {item.fieldCount} perguntas
              </span>
            </div>
          </div>
        </div>

        <div className={styles.actionsContainer}>
          <FormTemplateViewActionsDropdown template={template} />
        </div>
      </div>
    </header>
  );
};

export default FormTemplateViewHeader;
