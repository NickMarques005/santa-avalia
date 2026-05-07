import React from "react";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import AuthNavigationLinks from "../AuthNavigationLinks";
import AuthGuestButton from "../../controls/toggle/button/AuthGuestButton";
import { AuthNavigationContainerProps } from "./types";

const AuthNavigationContainer: React.FC<AuthNavigationContainerProps> = ({
  onAuthToggle,
  isAuthOpen,
  variant = "ghost",
  size = "md",
}) => {
  const { isMobileLargeDown } = useResponsive();

  // Define o mode para AuthNavigationLinks baseado no variant
  const navigationMode = variant === "ghost" ? "dark" : "light";
  const toggleVariant = variant === "light" ? "filled" : "glass";

  return isMobileLargeDown ? (
    <AuthGuestButton
      onAuthToggle={onAuthToggle}
      isAuthOpen={isAuthOpen}
      variant={toggleVariant}
      size={size}
      scheme={"white"}
    />
  ) : (
    <AuthNavigationLinks mode={navigationMode} />
  );
};

export default AuthNavigationContainer;
