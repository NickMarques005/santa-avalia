import { FC } from "react";
import { LuArrowLeft } from "react-icons/lu";
import styles from "./FormViewHeader.module.scss";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import FormViewerActionsDropdown from "@/features/form-builder/components/FormViewerActionsDropdown";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { CompleteFormBuilderPaths } from "@/shared/constants/paths/app/form-builder/formBuilderPaths";
import images from "@/shared/utils/ui/images/images";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { FormUser } from "@/features/form/types/form.types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext/useResponsive";
import FormViewMetaTrigger from "../FormViewMetaTrigger";

interface FormViewHeaderProps {
  formId: string;
  formTitle?: string;
  createdBy?: FormUser;
}

const FormViewHeader: FC<FormViewHeaderProps> = ({
  formId,
  formTitle,
  createdBy,
}) => {
  const { navigateBack } = useNavigationHelper();
  const { isMobileLargeDown } = useResponsive();

  const handleBack = () => {
    navigateBack(undefined, CompleteFormBuilderPaths.ROOT);
  };

  return (
    <header className={styles.header}>
      <div className={styles.topSection}>
        <div className={styles.infoContainer}>
          <div className={styles.titleContainer}>
            <IconToggleButton
              icon={LuArrowLeft}
              iconSize={20}
              ariaLabel="Voltar"
              title="Voltar"
              onClick={handleBack}
              variant="glass"
              radius="circle"
              size={isMobileLargeDown ? "xs" : "md"}
            />
            <h1 className={styles.title}>Modo Leitura</h1>
          </div>
          {!isMobileLargeDown && (
            <div className={styles.metaRow}>
              {formTitle && (
                <span className={styles.formTitle}>
                  <img
                    src={images.form_images.illustrations.generic_form_icon}
                    alt="Ícone de formulário"
                    className={styles.formTitleIcon}
                    loading="lazy"
                  />
                  {formTitle}
                </span>
              )}
              {createdBy && (
                <span className={styles.authorInfo}>
                  <AvatarGroup
                    members={[
                      {
                        id: createdBy.id,
                        name: createdBy.name,
                        avatar: createdBy.avatar,
                      },
                    ]}
                    maxVisible={1}
                    size={24}
                    hasLabel={false}
                  />
                  Feito por {createdBy.name}
                </span>
              )}
            </div>
          )}
        </div>

        <div className={styles.actionsContainer}>
          {isMobileLargeDown && (
            <FormViewMetaTrigger formTitle={formTitle} createdBy={createdBy} />
          )}
          <FormViewerActionsDropdown formId={formId} formTitle={formTitle} />
        </div>
      </div>
    </header>
  );
};

export default FormViewHeader;
