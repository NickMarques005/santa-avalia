import { FC } from "react";
import styles from "./FormLogoContainer.module.scss";
import { useCurrentBuildForm } from "../../contexts/CurrentBuildFormContext";
import { useFormLogoAction } from "../../hooks/ui/useFormLogoAction";
import images from "@/shared/utils/ui/images/images";
import clsx from "clsx";
import { FaFileLines } from "react-icons/fa6";
import { RiFolderOpenFill } from "react-icons/ri";

const FormLogoContainer: FC = () => {
  const { currentForm, relatedProject } = useCurrentBuildForm();
  const { handleLogoClick, getLogoRef, toggleActive } = useFormLogoAction();
  const formType = currentForm?.type;
  const logoFormImage = images.form_images.logo.santaavalia_form_icon_default;
  const projectImage = relatedProject?.image?.url;
  const projectName = relatedProject?.name;

  return (
    <div
      className={clsx(styles.container, toggleActive && styles.active)}
      onClick={handleLogoClick}
      ref={getLogoRef()}
      role="button"
      tabIndex={0}
      aria-label={`Informações do formulário ${formType === "event" ? "de evento" : "individual"}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleLogoClick();
        }
      }}
    >
      <div className={styles.imageWrapper}>
        {logoFormImage ? (
          <img
            src={logoFormImage}
            alt="Logo do formulário"
            className={styles.formImage}
          />
        ) : (
          <div className={styles.fallbackIcon}>
            <FaFileLines size={28} color="#bb3549" />
          </div>
        )}
      </div>

      {formType === "event" && (
        <div className={styles.projectBadge}>
          {projectImage ? (
            <img
              src={projectImage}
              alt={projectName || "Projeto"}
              className={styles.projectImage}
            />
          ) : (
            <div className={styles.projectIcon}>
              <RiFolderOpenFill size={12} color="#e94a4a" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FormLogoContainer;
