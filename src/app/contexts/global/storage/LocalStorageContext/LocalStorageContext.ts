import { createContext } from 'react';
import { LocalStorageContextType } from './types';

export const LocalStorageContext = createContext<LocalStorageContextType | undefined>(undefined);