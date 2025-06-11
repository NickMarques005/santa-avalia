import images from "@/shared/utils/ui/images/images";
import * as Styled from "./component.styled";
import { SSOButtonProps } from "./types";

const SSOButton: React.FC<SSOButtonProps> = ({
  onClick,
  type = "button",
  provider,
  variant = "default",
  disabled = false,
}) => {
  const getProviderIcon = (provider: string) => {
    switch (provider) {
      case "google":
        return images.authentication_images.single_signon_google_icon;
      case "microsoft":
        return images.authentication_images.single_signon_microsoft_icon;
      case "unisanta":
      default:
        return images.authentication_images.single_signon_unisanta_icon;
    }
  };

  const providerIcon = getProviderIcon(provider);

  return (
    <Styled.Container
      onClick={onClick}
      type={type}
      $variant={variant}
      $disabled={disabled}
      disabled={disabled}
    >
      <Styled.Icon src={providerIcon} alt={`${provider} logo`} />
    </Styled.Container>
  );
};

export default SSOButton;
