import React from "react";
import {
  TbFolder,
  TbBook,
  TbClipboardText,
  TbStar,
  TbChartBar,
} from "react-icons/tb";
import { ResourceKind } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export const KIND_ICON: Record<ResourceKind, React.ComponentType<{ size?: number; color?: string }>> = {
  project: TbFolder,
  discipline: TbBook,
  form: TbClipboardText,
  evaluation: TbStar,
  report: TbChartBar,
};

export const KIND_COLOR: Record<ResourceKind, string> = {
  project: "#ef4444",
  discipline: "#8b5cf6",
  form: "#22c55e",
  evaluation: "#f59e0b",
  report: "#3b82f6",
};

export const KIND_GRADIENT: Record<ResourceKind, string> = {
  project: "linear-gradient(155deg, #ef4444 0%, #b91c1c 100%)",
  discipline: "linear-gradient(155deg, #a78bfa 0%, #7c3aed 100%)",
  form: "linear-gradient(155deg, #4ade80 0%, #16a34a 100%)",
  evaluation: "linear-gradient(155deg, #fbbf24 0%, #d97706 100%)",
  report: "linear-gradient(155deg, #60a5fa 0%, #2563eb 100%)",
};