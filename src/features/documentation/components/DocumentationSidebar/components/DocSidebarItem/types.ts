import { DocItem } from "@/features/documentation/types/documentation.types";

export interface DocSidebarItemProps {
  item: DocItem;
  currentSlug: string | undefined;
}