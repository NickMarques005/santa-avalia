import React from "react";
import clsx from "clsx";
import { LuArrowUpRight, LuUsers, LuX } from "react-icons/lu";
import { toast } from "react-hot-toast";
import BaseToast from "@/shared/components/feedback/toast/BaseToast";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import styles from "./FormsEditingNowToast.module.scss";

interface EditingPerson {
  id: string;
  name: string;
  avatar?: string | null;
}

export interface FormsEditingNowToastItem {
  formId: string;
  title: string;
  actors: EditingPerson[];
}

export interface FormsEditingNowToastProps {
  toastId: string;
  visible: boolean;
  items: FormsEditingNowToastItem[];
  onView: () => void;
  onClose: () => void;
}

const firstName = (name: string) => name.trim().split(/\s+/)[0] || name;

// "A", "A e B", "A, B e mais N"
const listTitles = (titles: string[]) => {
  if (titles.length <= 2) return titles.join(" e ");
  return `${titles.slice(0, 2).join(", ")} e mais ${titles.length - 2}`;
};

/** Um aviso só para todos os forms que você editou e que outras pessoas estão editando agora. Persistente. */
const FormsEditingNowToast: React.FC<FormsEditingNowToastProps> = ({ toastId, visible, items, onView, onClose }) => {
  const people = [...new Map(items.flatMap((i) => i.actors).map((a) => [a.id, a])).values()];
  const single = items.length === 1;

  let title: string;
  let subtitle: string;
  if (single) {
    const [only] = items;
    const who = firstName(only.actors[0]?.name ?? "Alguém");
    const others = only.actors.length - 1;
    title = others > 0 ? `${who} e mais ${others} estão editando` : `${who} está editando`;
    subtitle = only.title;
  } else {
    title = `${items.length} formulários sendo editados`;
    subtitle = listTitles(items.map((i) => i.title));
  }

  const close = () => {
    toast.dismiss(toastId);
    onClose();
  };

  return (
    <BaseToast toastId={toastId} visible={visible} containerClassName={styles.container} maxWidth={440} persistent>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={clsx(styles.avatar, people.length === 1 && styles.avatarRing)}>
            <AvatarGroup
              members={people.map((p) => ({ id: p.id, name: p.name, avatar: p.avatar ?? undefined }))}
              maxVisible={3}
              size={people.length === 1 ? 56 : 40}
              hasLabel={false}
            />
          </div>

          <div className={styles.text}>
            <span className={styles.eyebrow}>Editando agora</span>
            <strong className={styles.title}>{title}</strong>
            <span className={styles.subtitle} title={subtitle}>
              {subtitle}
            </span>
          </div>
        </div>

        <div className={styles.footer}>
          <LuUsers className={styles.footerIcon} size={22} aria-hidden />
          <p className={styles.hint}>Você pode acompanhar as alterações em tempo real.</p>
          <button
            type="button"
            className={styles.action}
            onClick={() => {
              toast.dismiss(toastId);
              onView();
            }}
          >
            {single ? "Abrir formulário" : "Ver formulários"}
            <LuArrowUpRight size={16} aria-hidden />
          </button>
        </div>

        <button type="button" className={styles.close} onClick={close} aria-label="Fechar">
          <LuX size={18} />
        </button>
      </div>
    </BaseToast>
  );
};

export default FormsEditingNowToast;
