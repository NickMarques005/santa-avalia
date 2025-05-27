export const checkIfSessionCookieExists = () => {
    if (typeof document === 'undefined'){ 
        console.log("Documento Undefined");
        return false;
    }
    console.log("Verificando SessionCookie..");
    console.log(document);
    return document.cookie.includes('__session');
};