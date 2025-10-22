import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { DefaultComponentSizeDefinitions } from "@/shared/types/ui/size.types";

/**
 * Tamanhos padronizados para componentes do header
 */
export type HeaderComponentSizeDefinitions = DefaultComponentSizeDefinitions;
/**
 * Mapeamento de tamanhos em pixels
 */
export const HEADER_COMPONENT_SIZES = {
  xs: 36,
  sm: 40,
  md: 44,
  lg: 56,
} as const;

/**
 * Configurações de tamanhos por tipo de header e breakpoint
 */
export interface HeaderSizeConfig {
  /** Tamanho do logo */
  logo: HeaderComponentSizeDefinitions;
  /** Tamanho dos botões de ícone (menu, notificações, chat, etc) */
  iconButton: HeaderComponentSizeDefinitions;
  /** Tamanho do avatar do usuário */
  avatar: HeaderComponentSizeDefinitions;
  /** Tamanho em pixels do logo*/
  logoSize: string;
  /** Tamanho em pixels dos botões */
  iconButtonSize: string;
  /** Tamanho em pixels do avatar */
  avatarSize: string;
}

/**
 * Hook para obter tamanhos consistentes dos componentes do header
 * baseado na responsividade da aplicação
 */
export const useHeaderComponentSize = (
  headerType: "main" | "mobile" | "app"
): HeaderSizeConfig => {
  const { isMobileDown, isTabletSmallDown, isMobileMediumDown } =
    useResponsive();

  if (headerType === "mobile") {
    // Configuração para MobileMainPageHeader
    if (isMobileDown) {
      return {
        logo: "sm",
        iconButton: "sm",
        avatar: "sm",
        logoSize: `${HEADER_COMPONENT_SIZES.sm}px`,
        iconButtonSize: `${HEADER_COMPONENT_SIZES.sm}px`,
        avatarSize: `${HEADER_COMPONENT_SIZES.sm}px`,
      };
    }

    if (isMobileMediumDown) {
      return {
        logo: "sm",
        iconButton: "sm",
        avatar: "sm",
        logoSize: `${HEADER_COMPONENT_SIZES.sm}px`,
        iconButtonSize: `${HEADER_COMPONENT_SIZES.sm}px`,
        avatarSize: `${HEADER_COMPONENT_SIZES.sm}px`,
      };
    }

    // Tablet/Desktop (mobile header em telas maiores)
    return {
      logo: "md",
      iconButton: "md",
      avatar: "md",
      logoSize: `${HEADER_COMPONENT_SIZES.md}px`,
      iconButtonSize: `${HEADER_COMPONENT_SIZES.md}px`,
      avatarSize: `${HEADER_COMPONENT_SIZES.md}px`,
    };
  }

  // Configuração para MainHeader (desktop)
  if (isMobileDown) {
    return {
      logo: "sm",
      iconButton: "sm",
      avatar: "sm",
      logoSize: `${HEADER_COMPONENT_SIZES.sm}px`,
      iconButtonSize: `${HEADER_COMPONENT_SIZES.sm}px`,
      avatarSize: `${HEADER_COMPONENT_SIZES.sm}px`,
    };
  }

  if (isTabletSmallDown) {
    return {
      logo: "md",
      iconButton: "md",
      avatar: "md",
      logoSize: `${HEADER_COMPONENT_SIZES.md}px`,
      iconButtonSize: `${HEADER_COMPONENT_SIZES.md}px`,
      avatarSize: `${HEADER_COMPONENT_SIZES.md}px`,
    };
  }

  // Desktop completo
  return {
    logo: "md",
    iconButton: "md",
    avatar: "md",
    logoSize: `${HEADER_COMPONENT_SIZES.md}px`,
    iconButtonSize: `${HEADER_COMPONENT_SIZES.md}px`,
    avatarSize: `${HEADER_COMPONENT_SIZES.md}px`,
  };
};

/**
 * Converte um tamanho de componente para pixels
 */
export const getSizeInPixels = (size: HeaderComponentSizeDefinitions): number => {
  return HEADER_COMPONENT_SIZES[size];
};

/**
 * Converte pixels para rem (assumindo 16px base)
 */
export const pxToRem = (px: number): string => {
  return `${px / 16}rem`;
};
