import React from "react";
import "./styles.css";
import { NavigationLinkStructure } from "@/types/components/LinkTypes";
import ToggleLink from "@/shared-components/toggle/link/GenericLink";

interface NavigationLinksProps {
    links: NavigationLinkStructure[];
}

const NavigationLinks: React.FC<NavigationLinksProps> = ({ links }) => {
    return (
        <nav className="navigation-links">
            {links.map((link, index) => (
                <ToggleLink
                    key={index}
                    navigateTo={link.navigateTo}
                    variant={link.variant}
                    isToggle={link.isToggle}
                >
                    {link.label}
                </ToggleLink>
            ))}
        </nav>
    );
};

export default NavigationLinks;