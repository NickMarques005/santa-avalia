export type MenuTabKey = string | number;

export type MenuTabOption<Key extends MenuTabKey = MenuTabKey> = {
  key: Key;
  name?: string;
  icon?: string;
  iconActive?: string;
  ariaLabel?: string;
};

export type MenuTabBarProps<Key extends MenuTabKey = MenuTabKey> = {
  options: MenuTabOption<Key>[];
  activeKey: Key;
  onChange: (k: Key) => void;
  className?: string;
  size?: "xs" | "md" | "lg";
  activeColor?: string;
};