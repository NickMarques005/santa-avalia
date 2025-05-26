import styles from './footer-links-section.module.css';

const FooterLinksSection = () => {
    return (
        <>
            <div className={styles.linkSection}>
                <h4>Institucional</h4>
                <a href="#">Sobre nós</a>
                <a href="#">Contato</a>
                <a href="#">Blog</a>
            </div>

            <div className={styles.linkSection}>
                <h4>Suporte</h4>
                <a href="#">Central de ajuda</a>
                <a href="#">Fale conosco</a>
                <a href="#">FAQs</a>
            </div>
        </>
    );
};

export default FooterLinksSection;
