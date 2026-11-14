import { AvatarWrapScheme, AvatarWrapVariant } from "@/shared/components/primitives/avatar/AvatarWrap";
import type { AvatarCornerBadgeProps } from "@/shared/components/primitives/avatar/AvatarCornerBadge";

export interface AvatarSliderItem {
  id: string;
  name: string;
  avatar?: string | null;
  caption?: string;
  // Atalho para os selos de andamento (presets "done"/"pending" do AvatarCornerBadge).
  status?: "done" | "pending";
  // Selo livre no canto do avatar (ex.: { ...AVATAR_BADGE_PRESETS.leader }) — tem prioridade sobre `status`.
  badge?: AvatarCornerBadgeProps;
}

export interface AvatarSliderProps {
  items: AvatarSliderItem[];
  maxVisible?: number;
  avatarSize?: number;
  seeMoreLabel?: string;
  onSeeMore?: () => void;
  className?: string;
  avatarScheme?: AvatarWrapScheme;
  avatarVariant?: AvatarWrapVariant;
}
