import { useContext } from 'react';
import { SessionStorageContext } from './SessionStorageContext';
import { SessionStorageContextType } from './types';

export const useSessionStorage = (): SessionStorageContextType => {
  const context = useContext(SessionStorageContext);
  if (!context) {
    throw new Error('useSessionStorage deve ser usado dentro de um SessionStorageProvider');
  }
  return context;
};