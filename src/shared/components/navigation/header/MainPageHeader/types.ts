import { BaseHeaderProps } from "@/shared/types/components/header.types";

export interface MainPageHeaderProps extends BaseHeaderProps {
    scrollContainerRef?: React.RefObject<HTMLElement | null>;
};