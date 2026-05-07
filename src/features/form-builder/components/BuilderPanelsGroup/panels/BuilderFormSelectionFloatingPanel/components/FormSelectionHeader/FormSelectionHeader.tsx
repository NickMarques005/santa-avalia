import React from "react";
import styles from "./FormSelectionHeader.module.scss";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { FormSelectionHeaderProps } from "./types";
import images from "@/shared/utils/ui/images/images";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { IoMdClose } from "react-icons/io";

const FormSelectionHeader: React.FC<FormSelectionHeaderProps> = ({
  searchQuery,
  onSearchChange,
  onClose,
  closeDisabled,
}) => {
  const { isMobileLargeDown, isMobileDown } = useResponsive();

  const formBuilderIconSrc = images.form_images.illustrations.generic_form_icon;
  const searchInputPlaceholder = !isMobileDown
    ? "Pesquisar formulários"
    : "Pesquisar forms";

  return (
    <div className={styles.header}>
      <div className={styles.topSection}>
        <div className={styles.infoRow}>
          <div className={styles.titleContainer}>
            <div className={styles.iconContainer}>
              <img
                src={formBuilderIconSrc}
                alt="Form Builder Icon"
                className={styles.iconImage}
                loading="lazy"
              />
            </div>

            {!isMobileLargeDown && (
              <h2 className={styles.title}>Selecionar Formulários</h2>
            )}
          </div>

          <div className={styles.searchContainer}>
            <SearchDynamicInputField
              value={searchQuery}
              onChange={onSearchChange}
              placeholder={searchInputPlaceholder}
              variant="default"
              inputSize="md"
              maxLength={45}
              className={styles.customSearchInput}
            />
          </div>
        </div>

        <div className={styles.closeContainer}>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label={"Fechar painel"}
            title={"Fechar painel"}
            disabled={closeDisabled}
          >
            <IoMdClose size={24} color={"#888"} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormSelectionHeader;
