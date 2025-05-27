import { Outlet } from 'react-router-dom';
import MainPageHeader from '@/shared-components/header/MainPageHeader';
import MainPageFooter from '@/shared-components/footer/MainPageFooter';
import styles from './mainStructure.module.css';
import useScrollHandling from '@/hooks/ui/useScrollHandling';

const MainStructure = () => {
    useScrollHandling();    // Lida com o scroll da aplicação

    return (
        <div className={styles.layoutContainer}>
            <MainPageHeader />
            <main className={styles.mainContent}>
                <Outlet />
            </main>
            <MainPageFooter />
        </div>
    );
};

export default MainStructure;
