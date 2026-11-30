import { FC, ReactNode, Suspense, useState } from "react";

interface MountWhenOpenedProps {
  isOpen: boolean;
  children: ReactNode;
}

/**
 * Só monta os filhos (normalmente um painel/popup `lazy`) na primeira vez que `isOpen` vira true,
 * e mantém montado depois disso para a animação de saída rodar. Assim o código de um painel global
 * só é baixado quando alguém realmente o abre, e não no carregamento do app.
 */
const MountWhenOpened: FC<MountWhenOpenedProps> = ({ isOpen, children }) => {
  const [opened, setOpened] = useState(isOpen);
  if (isOpen && !opened) setOpened(true);

  if (!opened) return null;
  return <Suspense fallback={null}>{children}</Suspense>;
};

export default MountWhenOpened;
