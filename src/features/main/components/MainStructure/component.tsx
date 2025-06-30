import { Outlet } from 'react-router-dom';
import MainPageHeader from '@/shared/components/header/MainPageHeader';
import MainPageFooter from '@/shared/components/footer/MainPageFooter';
import useScrollHandling from '@/shared/hooks/ui/useScrollHandling';
import MainPageHeaderMobile from '@/shared/components/header/MainPageHeaderMobile';
import styles from './MainStructure.module.scss';
import { useResponsive } from '@/shared/hooks/ui/useResponsive';

const MainStructure = () => {
    useScrollHandling();
    const { isMobileOrTablet } = useResponsive();

    return (
        <div className={styles.layoutContainer}>
            {isMobileOrTablet ? <MainPageHeaderMobile /> : <MainPageHeader />}
            <main className={styles.mainContent}>
                <Outlet />
            </main>
            <MainPageFooter />
        </div>
    );
};

export default MainStructure;
