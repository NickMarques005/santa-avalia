import { createContext } from 'react';
import { UseFormBuilderCollapseReturn } from '../../hooks/collapse-expand/useFormBuilderCollapsingBehavior';

export const FormBuilderCollapseContext = createContext<UseFormBuilderCollapseReturn | null>(null);
