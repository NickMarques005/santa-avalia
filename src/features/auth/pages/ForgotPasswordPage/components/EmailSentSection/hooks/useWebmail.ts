export const useWebmailHandling = () => {
    const getWebmailLink = (email: string): string => {
        const domain = email.split("@")[1].toLowerCase();

        if (domain.includes("gmail.com")) return "https://mail.google.com";
        if (domain.includes("outlook.com") || domain.includes("hotmail.com"))
            return "https://outlook.live.com/mail/";
        if (domain.includes("yahoo.com")) return "https://mail.yahoo.com";
        if (domain.includes("icloud.com")) return "https://www.icloud.com/mail";
        if (domain.includes("unisanta.br")) return "https://outlook.office365.com/mail/";

        // Caso o domínio não seja reconhecido, redireciona para um genérico
        return "https://www.google.com/search?q=acessar email";
    };

    const openWebmail = (email: string) => {
        const webmailUrl = getWebmailLink(email);
        window.open(webmailUrl, "_blank");
    };

    return {
        getWebmailLink,
        openWebmail,
    };
};