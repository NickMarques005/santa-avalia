import React from "react";
import clsx from "clsx";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import type { FormPresenceActor } from "@/features/form-builder/types/form-presence.types";
import styles from "./FormPresenceAvatars.module.scss";

interface FormPresenceAvatarsProps {
  actors?: FormPresenceActor[];
  /** `cover`: sobre o screenshot, no canto inferior esquerdo; `inline`: no fluxo (ex.: pill da sessão). */
  placement?: "cover" | "inline";
  size?: number;
  className?: string;
}

/** Avatares (máx. 3, +N) de quem está editando o form agora. Ninguém → não renderiza. */
const FormPresenceAvatars: React.FC<FormPresenceAvatarsProps> = ({
  actors,
  placement = "cover",
  size = 24,
  className,
}) => {
  if (!actors?.length) return null;

  const names = actors.map((a) => a.name).join(", ");
  return (
    <div
      className={clsx(styles.root, styles[placement], className)}
      title={`Editando agora: ${names}`}
      aria-label={`Editando agora: ${names}`}
    >
      <AvatarGroup
        members={actors.map((a) => ({ id: a.id, name: a.name, avatar: a.avatar ?? undefined }))}
        maxVisible={3}
        size={size}
        hasLabel={false}
      />
    </div>
  );
};

export default FormPresenceAvatars;
