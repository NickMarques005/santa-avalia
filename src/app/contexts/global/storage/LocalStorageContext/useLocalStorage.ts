import { useContext } from 'react';
import { LocalStorageContext } from './LocalStorageContext';
import { LocalStorageContextType } from './types';

export const useLocalStorage = (): LocalStorageContextType => {
  const context = useContext(LocalStorageContext);
  if (!context) {
    throw new Error('useLocalStorage deve ser usado dentro de um LocalStorageProvider');
  }
  return context;
};