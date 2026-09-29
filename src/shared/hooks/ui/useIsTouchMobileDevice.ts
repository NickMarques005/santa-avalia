import { useEffect, useState } from "react";
import { isTouchDevice } from "@/shared/utils/ui/mobile/isTouchMobile";

// Versão reativa de isTouchDevice() (touch capaz + tela <= 1024px) -
// atualiza em resize/orientation change. Fonte única de verdade usada pelo
// Form Builder pra decidir entre os gestos touch (long press pra seleção
// múltipla, toolbar de seleção mobile) e os gestos desktop (mouse, marquee,
// menu de contexto) - evita que cada componente compute isTouchDevice() de
// forma independente e fique fora de sincronia.
//
// Não confundir com useIsTouchDevice (mesma pasta): aquele usa outro
// critério (hover:none/pointer:coarse OU largura <= 768px) pra decidir hover
// vs. tap em outras features - propositalmente não reaproveitado aqui pra
// não mudar o comportamento já validado do Form Builder.
export const useIsTouchMobileDevice = (): boolean => {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const update = () => setIsTouch(isTouchDevice());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return isTouch;
};

export default useIsTouchMobileDevice;
