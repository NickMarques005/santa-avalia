import { FC, RefObject } from "react";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import images from "@/shared/utils/ui/images/images";
import styles from "./FormViewMetaPopover.module.scss";
import { FormUser } from "@/features/form/types/form.types";

interface FormViewMetaPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  formTitle?: string;
  createdBy?: FormUser;
}

const FormViewMetaPopover: FC<FormViewMetaPopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
  formTitle,
  createdBy,
}) => {
  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement="bottom-end"
      maxWidth={300}
      className={styles.popoverContainer}
    >
      {formTitle && (
        <div className={styles.formRow}>
          <img
            src={images.form_images.illustrations.generic_form_icon}
            alt="Ícone de formulário"
            className={styles.formIcon}
          />
          <span className={styles.formTitle}>{formTitle}</span>
        </div>
      )}

      {formTitle && createdBy && <BaseDivider margin="0.625rem 0" />}

      {createdBy && (
        <div className={styles.authorRow}>
          <AvatarGroup
            members={[
              {
                id: createdBy.id,
                name: createdBy.name,
                avatar: createdBy.avatar,
              },
            ]}
            maxVisible={1}
            size={30}
            hasLabel={false}
          />
          <div className={styles.authorText}>
            <span className={styles.authorLabel}>Feito por</span>
            <span className={styles.authorName}>{createdBy.name}</span>
          </div>
        </div>
      )}
    </BasePopover>
  );
};

export default FormViewMetaPopover;
