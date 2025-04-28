const useServerAttributes = () => {
    const serverUrl = import.meta.env.VITE_SERVER_URL;
    const apiRoute = import.meta.env.VITE_API_ROUTE;

    const fullApiServerUrl = `${serverUrl}${apiRoute}`;

    return { serverUrl, fullApiServerUrl };
};

export default useServerAttributes;