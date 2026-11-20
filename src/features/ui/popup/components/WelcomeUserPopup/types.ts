import { WelcomePopupStatus } from "@/features/ui/popup/types/popup.welcome.types";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { AppRolePermission } from "@/shared/constants/permissions/appRolePermissions";

export type WelcomeSlideKey =
  | "welcome"
  | "feature_evaluate"
  | "feature_manage_events"
  | "feature_admin_panel"
  | "support";

export type FeatureLayout = "list" | "grid";

export interface WelcomeFeatureItem {
  image: string;
  iconBg: string; // background do iconWrap
  iconShadowColor: string; // rgba para o glow
  title: string;
  description: string;
}

// Slide

interface BaseSlide {
  key: WelcomeSlideKey;
  backgroundGradient: string;
  backgroundImage?: string;
  /** Sem permissão = todos veem; com permissão = só cargos que a têm (rolePermissions). */
  permission?: AppRolePermission;
  /** Atalho para a área que o slide apresenta; o clique conclui o popup. */
  cta?: { label: string; to: string };
}

export interface WelcomeHeroSlide extends BaseSlide {
  layout: "hero";
  title: string;
  message: string;
}

export interface WelcomeFeatureSlide extends BaseSlide {
  layout: "feature";
  title: string;
  description: string;
  features: WelcomeFeatureItem[];
  featureLayout: FeatureLayout;
}

export type WelcomeSlide = WelcomeHeroSlide | WelcomeFeatureSlide;

export interface WelcomeUserPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
  onMount?: () => void;
  userRole?: UserRole;
}

export interface UseWelcomePopupBehaviorReturn {
  status: WelcomePopupStatus | null;
  isLoading: boolean;
  shouldShow: boolean;
  markAsSeen: () => void;
  markAsDismissed: () => Promise<void>;
  markAsCompleted: () => Promise<void>;
}
