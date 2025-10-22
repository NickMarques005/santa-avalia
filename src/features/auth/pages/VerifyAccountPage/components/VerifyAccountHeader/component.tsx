import WrapperLogoApp from "@/shared/components/logo/WrapperLogoApp";
import styles from "./VerifyAccountHeader.module.scss";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";

const VerifyAccountHeader = () => {
    const { navigateToMainRoot } = useMainNavigation();
    return (
        <header className={styles.header}>
            <WrapperLogoApp
                navigateTo={navigateToMainRoot}
                size="4.4rem"
                showLabel={false}
            />
        </header>
    );
};

export default VerifyAccountHeader;
