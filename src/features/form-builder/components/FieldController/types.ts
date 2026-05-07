import { Control, FieldValues, RegisterOptions } from "react-hook-form";

export type ComponentLike<P = any> = React.ComponentType<P>;

export type FieldControllerProps<TFieldValues extends FieldValues, P> = {
  name: keyof TFieldValues & string;
  control: Control<TFieldValues>;
  component: ComponentLike<P>; // Base component (ShortTextBase, etc.)
  componentProps?: Omit<P, "value" | "onChange" | "error" | "id"> & { id?: string };
  rules?: RegisterOptions;
  defaultValue?: any;
};