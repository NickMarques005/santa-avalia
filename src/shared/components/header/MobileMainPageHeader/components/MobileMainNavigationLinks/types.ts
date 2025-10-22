import { NavigationLinkStructure } from "@/shared/types/components/link.types";

export interface MobileMainNavigationLinksProps {
    links: NavigationLinkStructure[];
    onLinkClick?: () => void;
}