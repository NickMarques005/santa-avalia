export interface DropIndicatorProps {
  // Variante maior — mesmo papel do antigo `isSection` do form-builder,
  // renomeado porque este componente não sabe o que é uma "seção".
  size?: "default" | "large";
  // Cor da linha/área destacada. Default é um azul neutro.
  color?: string;
  className?: string;
}
