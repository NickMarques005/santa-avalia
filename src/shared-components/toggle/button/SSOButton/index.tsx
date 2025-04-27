import images from "@/utils/ui/images/images";
import "./styles.css";

export type SSOProvider = "google" | "microsoft" | "unisanta";

interface SSOButtonProps {
    onClick?: () => void;
    type?: "submit" | "reset" | "button";
    provider: SSOProvider;
    variant?: string;
    disabled?: boolean;
}

export default function SSOButton({
    onClick,
    type = "button",
    provider,
    variant,
    disabled
}: SSOButtonProps) {

    const validateProviderIcon = (provider: SSOProvider) => {
        switch (provider) {
            case "google":
                return images.authentication_images.single_signon_google_icon;
            case "microsoft":
                return images.authentication_images.single_signon_microsoft_icon;
            case "unisanta":
                return images.authentication_images.single_signon_unisanta_icon;
            default:
                return images.authentication_images.single_signon_unisanta_icon;
        }
    }

    const providerIcon = validateProviderIcon(provider);

    return (
        <button
            disabled={disabled}
            className={`sso-button ${variant && variant} ${disabled && "disabled"}`}
            onClick={onClick} type={type}>
            <img
                src={providerIcon}
                alt={`${provider} logo`}
                style={{ width: 24, height: 24 }}
            />
        </button>
    );
}