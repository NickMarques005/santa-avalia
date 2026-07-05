import React from "react";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineEmail } from "react-icons/md";
import { ProviderId } from "@/shared/types/auth/authProvider.types";
import images from "@/shared/utils/ui/images/images";
import styles from "./ProviderBadge.module.scss";
import clsx from "clsx";

interface ProviderConfig {
  label: string;
}

const PROVIDER_CONFIG: Record<ProviderId, ProviderConfig> = {
  "google.com": {
    label: "Google",
  },
  "microsoft.com": {
    label: "Microsoft",
  },
  "password": {
    label: "E-mail",
  },
};

interface ProviderBadgeProps {
  provider: ProviderId;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "plain";
  iconSize?: number;
  className?: string;
}

const ProviderBadge: React.FC<ProviderBadgeProps> = ({
  provider,
  showLabel = true,
  size = "sm",
  variant = "default",
  iconSize = 16,
  className,
}) => {
  const cfg = PROVIDER_CONFIG[provider];
  if (!cfg) return null;

  const renderIcon = () => {
    switch (provider) {
      case "google.com":
        return <FcGoogle size={iconSize} />;

      case "microsoft.com":
        return (
          <img
            src={images.authentication_images.single_signon_microsoft_icon}
            alt="Microsoft"
            width={iconSize}
            height={iconSize}
            style={{ objectFit: "contain" }}
          />
        );

      case "password":
        return <MdOutlineEmail size={iconSize} />;

      default:
        return null;
    }
  };

  return (
    <span
      className={clsx(
        styles.badge,
        styles[`size-${size}`],
        styles[`variant-${variant}`],
        className
      )}
      title={cfg.label}
    >
      <span className={styles.icon}>{renderIcon()}</span>

      {showLabel && <span className={styles.label}>{cfg.label}</span>}
    </span>
  );
};

export default ProviderBadge;