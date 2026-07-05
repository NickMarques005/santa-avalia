import { WelcomePopupStatus } from "@/shared/types/features/popup/popup.welcome.types";
import { UserRole } from "@/shared/types/auth/userRole.types";

export type WelcomeSlideKey =
  | "welcome"
  | "role_avaliador"
  | "role_gerente"
  | "role_admin"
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
