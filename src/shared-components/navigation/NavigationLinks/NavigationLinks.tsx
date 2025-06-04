import { NavigationLinksProps } from "./types";
import * as Styled from "./NavigationLinks.styled";
import { BaseLink, BaseLinkVariant } from "@/shared-components/toggle/link/BaseLink";

const NavigationLinks = ({ links }: NavigationLinksProps) => {
  return (
    <Styled.Container>
      {links.map((link, index) => (
        <BaseLink
          key={index}
          navigateTo={link.navigateTo}
          variant={link.variant as BaseLinkVariant}
          isToggle={link.isToggle}
        >
          {link.label}
        </BaseLink>
      ))}
    </Styled.Container>
  );
};

export default NavigationLinks;
