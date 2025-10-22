import { useState, ReactNode } from 'react';
import { NavigationProgressContext } from './NavigationProgressContext';

interface Props {
  children: ReactNode;
}

export const NavigationProgressProvider = ({ children }: Props) => {
  const [loadingCount, setLoadingCount] = useState(0);

  const startLoading = () => setLoadingCount((prev) => prev + 1);
  const stopLoading = () => setLoadingCount((prev) => Math.max(prev - 1, 0));

  const isLoading = loadingCount > 0;

  return (
    <NavigationProgressContext.Provider
      value={{ isLoading, startLoading, stopLoading }}
    >
      {children}
    </NavigationProgressContext.Provider>
  );
};