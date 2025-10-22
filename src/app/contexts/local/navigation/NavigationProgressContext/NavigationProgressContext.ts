import { createContext } from 'react';
import { NavigationProgressContextType } from './types';

export const NavigationProgressContext = createContext<NavigationProgressContextType | null>(null);