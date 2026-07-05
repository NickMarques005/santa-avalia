export interface PageNavigationItem {
  label: string;
  path: string;
}

export interface NavListItem {
  slug: string;
  title: string;
  path: string;
}

export type PaginationVariant = "primary" | "neutral" | "minimal" | "admin";