import React from "react";
import WrapperLogoApp from "@/shared/components/primitives/logo/WrapperLogoApp";
import styles from "./MainSidebarHeader.module.scss";
import { MainSidebarHeaderProps } from "./types";
import { IoMdClose } from "react-icons/io";

const MainSidebarHeader: React.FC<MainSidebarHeaderProps> = ({ onClose }) => {
  return (
    <div className={styles.header}>
      <div className={styles.headerWrapper}>
        <div className={styles.logoWrap}>
          <WrapperLogoApp
            variant={"outline-black"}
            size={"42px"}
            showLabel={false}
            isLink={false}
          />
        </div>

        <button
          type="button"
          aria-label="Fechar menu principal"
          title="Fechar"
          onClick={onClose}
          className={styles.closeBtn}
        >
          <IoMdClose size={18} color="currentColor" />
        </button>
      </div>
    </div>
  );
};

export default MainSidebarHeader;
