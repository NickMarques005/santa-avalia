import { ReactNode } from "react";

export interface DesktopTopicHeaderProps {
    title: string;
    description?: string;
    children?: ReactNode;
    headerIllustration?: string;
    imageSrc?: string;
    imageAlt?: string;
}