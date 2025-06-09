import { AuthLinkProps } from "./types";
import * as Styled from "./component.styled";

const AuthLink = ({ to, label, variant }: AuthLinkProps) => {
  return (
    <Styled.StyledLink to={to} $variant={variant}>
      {label}
    </Styled.StyledLink>
  );
};

export default AuthLink;
