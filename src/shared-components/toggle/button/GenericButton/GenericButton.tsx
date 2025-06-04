import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import * as Styled from "./GenericButton.styled";
import { GenericButtonProps } from "./types";

const GenericButton = ({
  onClick,
  textLabel,
  iconLeft,
  iconRight,
  variant = "default",
}: GenericButtonProps) => {
  return (
    <Styled.Container onClick={onClick} $variant={variant}>
      {iconLeft && (
        <BaseIcon
          name={iconLeft.name}
          size={iconLeft.size}
          color={iconLeft.color}
        />
      )}

      {textLabel && <Styled.Label>{textLabel}</Styled.Label>}

      {iconRight && (
        <BaseIcon
          name={iconRight.name}
          size={iconRight.size}
          color={iconRight.color}
        />
      )}
    </Styled.Container>
  );
};

export default GenericButton;
