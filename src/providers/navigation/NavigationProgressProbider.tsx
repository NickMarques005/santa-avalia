import { createContext, useContext, useState } from 'react';

type NavigationProgressContextType = {
    isLoading: boolean;
    startLoading: () => void;
    stopLoading: () => void;
};

const NavigationProgressContext = createContext<NavigationProgressContextType | null>(null);

export const NavigationProgressProvider = ({ children }: { children: React.ReactNode }) => {
    const [loadingCount, setLoadingCount] = useState(0);

    const startLoading = () => setLoadingCount((prev) => prev + 1);
    const stopLoading = () => setLoadingCount((prev) => Math.max(prev - 1, 0));

    const isLoading = loadingCount > 0;

    return (
        <NavigationProgressContext.Provider value={{ isLoading, startLoading, stopLoading }}>
            {children}
        </NavigationProgressContext.Provider>
    );
};

export const useNavigationProgress = () => {
    const context = useContext(NavigationProgressContext);
    if (!context) throw new Error('useNavigationProgress deve ser usado dentro de NavigationProgressProvider');
    return context;
};
