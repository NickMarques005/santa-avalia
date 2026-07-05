import { useContext } from 'react';
import { DropdownLayerContext } from './DropdownLayerContext';

export const useDropdownLayer = () => {
  const context = useContext(DropdownLayerContext);
  if (!context) {
    throw new Error('useDropdownLayer deve ser usado dentro de DropdownLayerProvider');
  }
  return context;
};