import FooterBottomSection from './components/FooterBottomSection';
import FooterBrandSection from './components/FooterBrandSection';
import FooterLinksSection from './components/FooterLinksSection';
import styles from './main-page-footer.module.css';

const MainPageFooter = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.wrapper}>
                <div className={styles.topSection}>
                    <FooterBrandSection />
                    <FooterLinksSection />
                </div>
                <div className={styles.divider} />
                <FooterBottomSection />
            </div>
        </footer>
    );
};

export default MainPageFooter;
