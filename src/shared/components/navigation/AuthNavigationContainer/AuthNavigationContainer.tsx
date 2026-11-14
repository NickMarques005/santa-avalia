import React from "react";
import clsx from "clsx";
import { FaUser } from "react-icons/fa6";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import AuthNavigationLinks from "../AuthNavigationLinks";
import AuthGuestButton from "../../controls/toggle/button/AuthGuestButton";
import { AuthNavigationContainerProps } from "./types";
import styles from "./AuthNavigationContainer.module.scss";

// Entrar / Criar Conta do visitante nos headers públicos:
// - até isMobileLarge: ícone que abre o drawer de autenticação (controlado pelo header via onAuthToggle);
// - até isTabletLarge: ícone que abre um popover com os mesmos dois botões do desktop (o header fica sem espaço pra
//   eles ao lado da busca e do "Em andamento");
// - acima: os dois botões inline.
const AuthNavigationContainer: React.FC<AuthNavigationContainerProps> = ({
  onAuthToggle,
  isAuthOpen,
  variant = "ghost",
  size = "md",
}) => {
  const { isMobileLargeDown, isTabletLargeDown } = useResponsive();
  const popover = useGenericToggle(false, "auth-navigation-popover");

  // Define o mode para AuthNavigationLinks baseado no variant
  const navigationMode = variant === "ghost" ? "dark" : "light";
  const toggleVariant = variant === "light" ? "filled" : "glass";

  if (isMobileLargeDown) {
    return (
      <AuthGuestButton
        onAuthToggle={onAuthToggle}
        isAuthOpen={isAuthOpen}
        variant={toggleVariant}
        size={size}
        scheme={"white"}
      />
    );
  }

  if (isTabletLargeDown) {
    return (
      <>
        <IconToggleButton
          ref={popover.triggerRef as React.RefObject<HTMLButtonElement>}
          icon={FaUser}
          ariaLabel="Entrar ou criar conta"
          title="Entrar ou criar conta"
          active={popover.isOpen}
          onClick={popover.toggle}
          variant={toggleVariant}
          scheme="white"
          size={size}
          className={styles.toggleBtn}
        />
        <BasePopover
          isOpen={popover.isOpen}
          onClose={popover.close}
          triggerRef={popover.triggerRef}
          placement="bottom-end"
          maxWidth={240}
          className={clsx(styles.popover, navigationMode === "dark" && styles.popoverDark)}
        >
          {/* fecha ao escolher: a navegação pra tela de auth não desmonta este header em todos os casos */}
          <div className={styles.popoverContent} onClickCapture={popover.close}>
            <AuthNavigationLinks mode={navigationMode} mobile />
          </div>
        </BasePopover>
      </>
    );
  }

  return <AuthNavigationLinks mode={navigationMode} />;
};

export default AuthNavigationContainer;
