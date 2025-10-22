import { useContext } from 'react';
import { NavigationProgressContext } from './NavigationProgressContext';

export const useNavigationProgress = () => {
  const context = useContext(NavigationProgressContext);
  if (!context) {
    throw new Error('useNavigationProgress deve ser usado dentro de NavigationProgressProvider');
  }
  return context;
};