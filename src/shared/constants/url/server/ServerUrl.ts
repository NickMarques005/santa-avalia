export const serverUrl = import.meta.env.VITE_SERVER_URL;
const apiRoute = import.meta.env.VITE_API_ROUTE;
export const fullApiServerUrl = `${serverUrl}${apiRoute}`;
