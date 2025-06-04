import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import * as Styled from "./FooterBrandSection.styled";

const FooterBrandSection = () => {
  return (
    <Styled.LogoSection>
      <Styled.Logo
        src={
          "https://ik.imagekit.io/ogsugi6fx/santa-avalia/unisanta-logo-white.png?updatedAt=1748112728206"
        }
        alt="Logo"
      />
      <Styled.InfoContainer>
        <p>Conectando pessoas, avaliando projetos, impulsionando o futuro.</p>
        <Styled.SocialIcons>
          <a
            href="https://www.facebook.com/universidadesantacecilia"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BaseIcon name="FaFacebook" color="white" />
          </a>
          <a
            href="https://www.twitter.com/unisantaoficial"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BaseIcon name="FaTwitter" color="white" />
          </a>
          <a
            href="https://www.youtube.com/user/unisantaweb"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BaseIcon name="FaYoutube" color="white" />
          </a>
          <a
            href="https://www.instagram.com/unisanta_oficial/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BaseIcon name="FaInstagram" color="white" />
          </a>
          <a
            href="https://www.linkedin.com/school/universidade-santa-cec%C3%ADlia/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BaseIcon name="FaLinkedin" color="white" />
          </a>
          <a
            href="https://www.tiktok.com/@unisanta_oficial?lang=pt-BR"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BaseIcon name="FaTiktok" color="white" />
          </a>
        </Styled.SocialIcons>
      </Styled.InfoContainer>
    </Styled.LogoSection>
  );
};

export default FooterBrandSection;
