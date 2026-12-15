import type { IconType } from "react-icons";
import { LuAward, LuCrown, LuLightbulb, LuMedal, LuStar, LuTrophy } from "react-icons/lu";
import type { AwardIcon } from "@/features/awards/types/award.types";

export const AWARD_ICONS: Record<AwardIcon, { icon: IconType; label: string }> = {
  trophy: { icon: LuTrophy, label: "Troféu" },
  medal: { icon: LuMedal, label: "Medalha" },
  star: { icon: LuStar, label: "Estrela" },
  ribbon: { icon: LuAward, label: "Laço" },
  crown: { icon: LuCrown, label: "Coroa" },
  lightbulb: { icon: LuLightbulb, label: "Ideia" },
};

export const AWARD_ICON_KEYS = Object.keys(AWARD_ICONS) as AwardIcon[];
