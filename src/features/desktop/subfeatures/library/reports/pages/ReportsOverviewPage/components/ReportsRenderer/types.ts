import type { RenderViewType } from "@/shared/types/controls/view.types";
import type { ReportsGridProps } from "../ReportsGrid/types";

export interface ReportsRendererProps extends ReportsGridProps {
  view: RenderViewType;
  isMobile: boolean;
  total: number;
  pageSize: number;
}
