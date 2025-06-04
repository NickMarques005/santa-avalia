import { BaseLoader } from "@/shared-components/loader/BaseLoader";
import * as Styled from "./BaseButton.styled";
import { BaseButtonProps } from "./types";

const BaseButton: React.FC<BaseButtonProps> = ({
    onClick,
    textLabel,
    type = "button",
    disabled = false,
    loading = false,
}) => {
    return (
        <Styled.BaseButtonContainer
            onClick={onClick}
            type={type}
            disabled={disabled}
            $isDisabled={disabled}
        >
            {loading ? (
                <BaseLoader size={18} loading={loading} />
            ) : (
                <Styled.BaseLabel>{textLabel}</Styled.BaseLabel>
            )}
        </Styled.BaseButtonContainer>
    );
};

export default BaseButton;