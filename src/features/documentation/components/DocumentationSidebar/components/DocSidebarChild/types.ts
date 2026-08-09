import { DocItem } from "@/features/documentation/types/documentation.types";

export interface DocSidebarChildProps {
  item: DocItem;
  currentSlug: string | undefined;
}