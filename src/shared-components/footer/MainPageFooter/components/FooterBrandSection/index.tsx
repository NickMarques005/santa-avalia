import { BaseIcon } from '@/shared-components/icon/BaseIcon';
import styles from './footer-brand-section.module.css';

const FooterBrandSection = () => {
    return (
        <div className={styles.logoSection}>
            <img
                src={"https://ik.imagekit.io/ogsugi6fx/santa-avalia/unisanta-logo-white.png?updatedAt=1748112728206"}
                alt="Logo"
                className={styles.logo}
            />
            <div className={styles.infoContainer}>
                <p>Conectando pessoas, avaliando projetos, impulsionando o futuro.</p>
                <div className={styles.socialIcons}>
                    <a href="https://www.facebook.com/universidadesantacecilia" target="_blank">
                        <BaseIcon name={"FaFacebook"} color={"white"} />
                    </a>
                    <a href="https://www.twitter.com/unisantaoficial" target="_blank">
                        <BaseIcon name={"FaTwitter"} color={"white"} />
                    </a>
                    <a href="https://www.google.com.br/url?sa=t&rct=j&q=&esrc=s&source=web&cd=1&cad=rja&uact=8&ved=0ahUKEwjb2pqfk77KAhXMfpAKHbJmB30QFggdMAA&url=https%3A%2F%2Fwww.youtube.com%2Fuser%2Funisantaweb&usg=AFQjCNE99p_JP-Tyc-NGZxVk3r8W_Xezxw&sig2=M7MQaSMWhJvRQOesjJnufg" target="_blank">
                        <BaseIcon name={"FaYoutube"} color={"white"} />
                    </a>
                    <a href="https://www.instagram.com/unisanta_oficial/" target="_blank">
                        <BaseIcon name={"FaInstagram"} color={"white"} />
                    </a>
                    <a href="https://www.linkedin.com/school/universidade-santa-cec%C3%ADlia/?viewAsMember=true" target="_blank">
                        <BaseIcon name={"FaLinkedin"} color={"white"} />
                    </a>
                    <a href="https://www.tiktok.com/@unisanta_oficial?lang=pt-BR" target="_blank">
                        <BaseIcon name={"FaTiktok"} color={"white"} />
                    </a>
                </div>
            </div>

        </div>
    );
};

export default FooterBrandSection;
