import { BaseLinkProps } from "./types";
import * as Styled from "./BaseLink.styled";

const BaseLink = ({
  navigateTo,
  children,
  variant,
  isToggle = false,
}: BaseLinkProps) => {
  return (
    <Styled.Container $isToggle={isToggle}>
      <Styled.Link onClick={navigateTo} $variant={variant}>
        {children}
      </Styled.Link>
    </Styled.Container>
  );
};

export default BaseLink;
