import { useContext } from 'react';
import { FormToolbarActionsContext } from './FormToolbarActionsContext';
import { FormToolbarActionsContextValue } from './types';

export const useFormToolbarActions = (): FormToolbarActionsContextValue => {
  const context = useContext(FormToolbarActionsContext);

  if (context === undefined) {
    throw new Error('useFormActions deve ser usado dentro de FormActionsProvider');
  }

  return context;
};