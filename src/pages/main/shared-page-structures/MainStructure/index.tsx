import { Outlet } from 'react-router-dom';
import MainPageHeader from '@/shared-components/header/MainPageHeader';
import MainPageFooter from '@/shared-components/footer/MainPageFooter';
import styles from './mainStructure.module.css';

const MainStructure = () => {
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
