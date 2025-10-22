import { createContext } from 'react';
import { SessionStorageContextType } from './types';

export const SessionStorageContext = createContext<SessionStorageContextType | undefined>(undefined);