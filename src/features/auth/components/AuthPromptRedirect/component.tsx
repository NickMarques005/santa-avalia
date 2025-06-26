import { AuthPromptRedirectProps } from "./types";
import styles from "./AuthPromptRedirect.module.scss";
import AuthLink from "@/shared/components/toggle/link/AuthLink";
import clsx from "clsx";

const AuthPromptRedirect = ({
    promptText,
    linkText = "link",
    to,
    userRole,
    promptType = "default",
}: AuthPromptRedirectProps) => {
    const getPromptLinkVariant = (): "admin" | "admin-light" | "default" | "default-light" => {
        if (userRole === "administrador") {
            return promptType === "light" ? "admin-light" : "admin";
        }
        return promptType === "light" ? "default-light" : "default";
    };

    const getPromptTextClass = (): string => {
        return promptType === "light" ? styles.lightText : styles.defaultText;
    };


    return (
        <div className={styles.promptContainer}>
            <span className={clsx(styles.promptText, getPromptTextClass())}>
                {promptText}
            </span>
            <AuthLink to={to} label={linkText} variant={getPromptLinkVariant()} />
        </div>
    );
};

export default AuthPromptRedirect;
