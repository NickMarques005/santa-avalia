import { DocItem } from "@/shared/types/features/doc/documentation.types";

export interface DocSidebarChildProps {
  item: DocItem;
  currentSlug: string | undefined;
}