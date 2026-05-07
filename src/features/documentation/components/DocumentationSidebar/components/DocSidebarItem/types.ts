import { DocItem } from "@/shared/types/features/doc/documentation.types";

export interface DocSidebarItemProps {
  item: DocItem;
  currentSlug: string | undefined;
}