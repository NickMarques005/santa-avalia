import * as Styled from "./component.styled";
import { useFooterLinksSection } from "./hooks/useFooterLinksSection";

const FooterLinksSection: React.FC = () => {
  const { linkGroups } = useFooterLinksSection();

  return (
    <Styled.LinksContainer>
      {linkGroups.map((group) => (
        <Styled.LinkSection key={group.title}>
          <Styled.SectionTitle>{group.title}</Styled.SectionTitle>
          {group.links.map((link) => (
            <Styled.LinkItem
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </Styled.LinkItem>
          ))}
        </Styled.LinkSection>
      ))}
    </Styled.LinksContainer>
  );
};

export default FooterLinksSection;
