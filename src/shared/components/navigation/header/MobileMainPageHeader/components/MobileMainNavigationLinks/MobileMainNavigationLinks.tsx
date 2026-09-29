import React from "react";
import { Link } from "react-router-dom";
import styles from "./MobileMainNavigationLinks.module.scss";
import { NavigationLinkStructure } from "@/shared/types/components/link.types";
import { MobileMainNavigationLinksProps } from "./types";

const MobileMainNavigationLinks: React.FC<MobileMainNavigationLinksProps> = ({
    links,
    onLinkClick
}) => {
    if (!links || !links.length) return null;

    return (
        <nav className={styles.navLinks} aria-label="Navegação principal">
            {links.map((link: NavigationLinkStructure, idx: number) => {
                const handle = (e: React.MouseEvent) => {
                    if (!link.href && !link.to) e.preventDefault();

                    try {
                        if (typeof link.navigateTo === "function") link.navigateTo();
                        else if (typeof link.onClick === "function") link.onClick(e as React.MouseEvent<HTMLAnchorElement, MouseEvent>);

                        // Fecha o sidebar após navegação
                        if (onLinkClick) onLinkClick();
                    } catch (err) {
                        console.error(err);
                    }
                };

                const key = String(link.key ?? link.label ?? idx);
                const ariaLabel = link.ariaLabel ?? link.label;
                const href = link.href ?? link.to ?? "#";

                const isExternal = typeof href === "string" && /^(https?:)?\/\//.test(href);
                const target = isExternal ? "_blank" : undefined;
                const rel = isExternal ? "noopener noreferrer" : undefined;

                // rota interna do app — navegação client-side via router
                if (!link.href && link.to) {
                    return (
                        <Link
                            key={key}
                            to={link.to}
                            className={styles.navButton}
                            onClick={handle}
                            aria-label={ariaLabel}
                        >
                            <span className={styles.navButtonLabel}>{link.label}</span>
                        </Link>
                    );
                }

                return (
                    <a
                        key={key}
                        href={href}
                        className={styles.navButton}
                        onClick={handle}
                        aria-label={ariaLabel}
                        target={target}
                        rel={rel}
                    >
                        <span className={styles.navButtonLabel}>{link.label}</span>
                    </a>
                );
            })}
        </nav>
    );
};

export default MobileMainNavigationLinks;