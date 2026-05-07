import { createContext } from 'react';
import { FormToolbarActionsContextValue } from './types';

export const FormToolbarActionsContext = createContext<FormToolbarActionsContextValue | undefined>(
  undefined
);

FormToolbarActionsContext.displayName = 'FormToolbarActionsContext';