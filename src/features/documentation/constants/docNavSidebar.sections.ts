import { docConfig } from "@/features/documentation/config/docConfig";
import { BaseNavSidebarSection } from "@/shared/components/navigation/nav-bar/BaseNavSidebar/types";
import { docPath } from "@/shared/constants/paths/main/documentationPaths";

export const docNavSidebarSections: BaseNavSidebarSection[] = docConfig.map(
  (section) => ({
    title: section.title,
    items: section.items.map((item) => ({
      label: item.title,
      path: docPath(item.slug),
      children: item.children?.map((child) => ({
        label: child.title,
        path: docPath(child.slug),
      })),
    })),
  })
);