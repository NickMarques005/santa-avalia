import { FC } from "react";
import styles from "./FormLogoContainer.module.scss";
import { useCurrentBuildForm } from "../../contexts/CurrentBuildFormContext";
import { useFormLogoAction } from "../../hooks/ui/useFormLogoAction";
import images from "@/shared/utils/ui/images/images";
import clsx from "clsx";
import { FaFileLines, FaFolderOpen } from "react-icons/fa6";

const FormLogoContainer: FC = () => {
  const { currentForm } = useCurrentBuildForm();
  const { handleLogoClick, getLogoRef, toggleActive } = useFormLogoAction();
  const formType = currentForm?.type;
  const logoFormImage = images.form_images.logo.santaavalia_form_icon_default;
  // Badge mostra só o primeiro projeto vinculado — lista completa fica no
  // popover de informações (EventFormContentPopover/ProjectSection).
  const firstProject = currentForm?.projects?.[0];
  const projectImage = firstProject?.avatarUrl ?? undefined;
  const projectName = firstProject?.name;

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
              <FaFolderOpen size={16} color="#bb2f2f" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FormLogoContainer;
