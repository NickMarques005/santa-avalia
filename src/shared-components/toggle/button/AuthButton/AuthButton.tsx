
import { BaseLoader } from "@/shared-components/loader/BaseLoader";
import * as Styled from "./AuthButton.styled";
import { AuthButtonProps } from "./types";

const AuthButton: React.FC<AuthButtonProps> = ({
  onClick,
  textLabel,
  type = "submit",
  userRole,
  style,
  disabled = false,
  loading = false,
}) => {
  const isAdmin = userRole === "administrador";

  return (
    <Styled.Container
      onClick={onClick}
      type={type}
      style={style}
      disabled={disabled}
      $isAdmin={isAdmin}
      $isDisabled={disabled}
    >
      {loading ? (
        <BaseLoader size={18} loading={loading} />
      ) : (
        <Styled.Label>{textLabel}</Styled.Label>
      )}
    </Styled.Container>
  );
};

export default AuthButton;
