import images from "@/shared/utils/ui/images/images";
import styles from "./SSOButton.module.scss";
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
    <button
      onClick={onClick}
      type={type}
      className={`${styles.container} ${styles[variant]} ${
        disabled ? styles.disabled : ""
      }`}
      disabled={disabled}
    >
      <img className={styles.icon} src={providerIcon} alt={`${provider} logo`} />
    </button>
  );
};

export default SSOButton;
