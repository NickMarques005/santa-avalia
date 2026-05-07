
export interface LinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface LinkGroup {
  title: string;
  links: LinkItem[];
}