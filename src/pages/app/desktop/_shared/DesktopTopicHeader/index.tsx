import { ReactNode } from "react";
import { DesktopTopicHeaderLayout } from "./layout"

interface DesktopTopicHeaderProps {
    title: string;
    description?: string;
    children?: ReactNode;
}

export const DesktopTopicHeader = ({
    title,
    description,
    children
}: DesktopTopicHeaderProps) => {

    return (
        <DesktopTopicHeaderLayout
            title={title}
            description={description}
            children={children}
        />
    )
}