import React from "react";
import { Link } from "react-router-dom";
import styles from "./MainNavigationLinks.module.scss";
import { NavigationLinkStructure } from "@/shared/types/components/link.types";

const MainNavigationLinks: React.FC<{ links: NavigationLinkStructure[] }> = ({ links }) => {
    if (!links || !links.length) return null;

    return (
        <nav className={styles.navLinks} aria-label="Navegação principal">
            {links.map((link: NavigationLinkStructure, idx: number) => {
                const handle = (e: React.MouseEvent) => {
                    if (!link.href && !link.to) e.preventDefault();

                    try {
                        if (typeof link.navigateTo === "function") link.navigateTo();
                        else if (typeof link.onClick === "function") link.onClick(e as React.MouseEvent<HTMLAnchorElement, MouseEvent>);
                    } catch (err) {
                        console.error(err);
                    }
                };

                const key = String(link.key ?? link.label ?? idx);
                const ariaLabel = link.ariaLabel ?? link.label;
                const href = link.href ?? link.to ?? "#";

                // se for link externo e não foi passado target, abre em nova aba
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

export default MainNavigationLinks;