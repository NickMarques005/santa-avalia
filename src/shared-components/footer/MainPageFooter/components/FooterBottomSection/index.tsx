import styles from './footer-bottom-section.module.css';

const FooterBottomSection = () => {
    return (
        <div className={styles.bottomSection}>
            <p>&copy; {new Date().getFullYear()} Santa Avalia. Todos os direitos reservados.</p>
            <p>
                <a href="#">Política de Cookies</a> |{' '}
                <a href="#">Política de Privacidade</a> |{' '}
                <a href="#">Termos de Uso</a>
            </p>
        </div>
    );
};

export default FooterBottomSection;
