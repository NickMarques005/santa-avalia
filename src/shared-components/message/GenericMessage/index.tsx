
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import "./styles.css";

interface GenericMessageProps {
    iconName?: string;
    iconSize?: number;
    iconColor?: string;
    messageText: string;
    messageContainerVariant?: string;
}

const GenericMessage = ({
    iconName,
    iconColor,
    iconSize,
    messageText,
    messageContainerVariant,
}: GenericMessageProps) => {
    return (
        <div className={`message-container ${messageContainerVariant}`}>
            {iconName && <BaseIcon name={iconName} color={iconColor} size={iconSize} />}
            <span>{messageText}</span>
        </div>
    );
};

export default GenericMessage;