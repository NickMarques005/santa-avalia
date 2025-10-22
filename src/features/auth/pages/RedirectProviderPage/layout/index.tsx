// layouts/RedirectProviderLayout.tsx
import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import styles from "./RedirectProviderLayout.module.scss";
import BaseLoaderBox from "@/shared/components/loader/BaseLoaderBox";
import { FaGoogle, FaMicrosoft } from "react-icons/fa6";
import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";

const RedirectProviderLayout = () => {
  const { hardNavigateToSignIn } = useAuthAppNavigation();
  const [params] = useSearchParams();
  const provider = params.get("provider");

  // ✅ Validação e fallback
  useEffect(() => {
    if (!provider || !["Google", "Microsoft"].includes(provider)) {
      hardNavigateToSignIn();
    }
  }, [provider]);

  const ProviderIcon = useMemo(() => {
    if (provider === "Google") return FaGoogle;
    if (provider === "Microsoft") return FaMicrosoft;
    return null;
  }, [provider]);

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.loadingContainer}>
          <div className={styles.loaderWrapper}>
            <BaseLoaderBox size={160} />
            {ProviderIcon && (
              <div className={styles.iconWrapper}>
                <ProviderIcon className={styles.icon} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RedirectProviderLayout;