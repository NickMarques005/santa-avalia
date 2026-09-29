import { FC, useRef, useState } from "react";
import styles from "./FormViewMetaTrigger.module.scss";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import FormViewMetaPopover from "./FormViewMetaPopover";
import images from "@/shared/utils/ui/images/images";
import { FormUser } from "@/features/form/types/form.types";

interface FormViewMetaTriggerProps {
  formTitle?: string;
  createdBy?: FormUser;
}

const FormViewMetaTrigger: FC<FormViewMetaTriggerProps> = ({
  formTitle,
  createdBy,
}) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  if (!formTitle && !createdBy) return null;

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        className={styles.trigger}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Ver informações do formulário"
        aria-expanded={isOpen}
      >
        <ProfileAvatar avatarImage={createdBy?.avatar} size={34} />
        <span className={styles.badge}>
          <img
            src={images.form_images.illustrations.generic_form_icon}
            alt=""
            className={styles.badgeIcon}
          />
        </span>
      </button>

      <FormViewMetaPopover
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        triggerRef={triggerRef}
        formTitle={formTitle}
        createdBy={createdBy}
      />
    </>
  );
};

export default FormViewMetaTrigger;
