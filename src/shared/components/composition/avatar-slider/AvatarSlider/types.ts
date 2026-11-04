import { AvatarWrapScheme, AvatarWrapVariant } from "@/shared/components/primitives/avatar/AvatarWrap";

export interface AvatarSliderItem {
  id: string;
  name: string;
  avatar?: string | null;
  caption?: string;
  status?: "done" | "pending";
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
