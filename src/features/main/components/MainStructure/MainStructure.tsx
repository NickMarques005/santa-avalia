import { Outlet } from 'react-router-dom';
import { MainPageHeader } from '@/shared/components/header/MainPageHeader';
import { MainPageFooter } from '@/shared/components/footer/MainPageFooter';
import useScrollHandling from '@/shared/hooks/ui/useScrollHandling';
import { useBreakpoint } from '@/shared/hooks/ui/useBreakpoint';
import { MainPageHeaderMobile } from '@/shared/components/header/MainPageHeaderMobile';
import styles from './MainStructure.module.scss';
import { isMobileOrTablet } from '@/shared/utils/ui/breakpoint/isMobileOrTablet';

const MainStructure = () => {
    useScrollHandling();
    const breakpoint = useBreakpoint();
    
    const isMobileOrTabletScreen = isMobileOrTablet(breakpoint);

    return (
        <div className={styles.layoutContainer}>
            {isMobileOrTabletScreen ? <MainPageHeaderMobile /> : <MainPageHeader />}
            <main className={styles.mainContent}>
                <Outlet />
            </main>
            <MainPageFooter />
        </div>
    );
};

export default MainStructure;
