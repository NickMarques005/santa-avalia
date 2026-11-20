import React from "react";
import { LuX } from "react-icons/lu";
import { toast } from "react-hot-toast";
import BaseToast from "@/shared/components/feedback/toast/BaseToast";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import milestone from "../MilestoneCompletedToast/MilestoneCompletedToast.module.scss";
import summary from "../ProgressSummaryToast/ProgressSummaryToast.module.scss";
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

/** Um aviso só para todos os forms que você editou e que outras pessoas estão editando agora. Persistente. */
const FormsEditingNowToast: React.FC<FormsEditingNowToastProps> = ({ toastId, visible, items, onView, onClose }) => {
  const people = [...new Map(items.flatMap((i) => i.actors).map((a) => [a.id, a])).values()];

  let title: string;
  if (items.length === 1) {
    const [only] = items;
    const who = firstName(only.actors[0]?.name ?? "Alguém");
    const others = only.actors.length - 1;
    title = others > 0
      ? `${who} e mais ${others} estão editando o form ${only.title}`
      : `${who} está editando o form ${only.title}`;
  } else {
    title = `${items.length} formulários que você editou estão sendo editados agora`;
  }

  const close = () => {
    toast.dismiss(toastId);
    onClose();
  };

  return (
    <BaseToast toastId={toastId} visible={visible} containerClassName={milestone.container} maxWidth={380} persistent>
      <div className={milestone.card}>
        <div className={styles.avatars}>
          <AvatarGroup
            members={people.map((p) => ({ id: p.id, name: p.name, avatar: p.avatar ?? undefined }))}
            maxVisible={3}
            size={30}
            hasLabel={false}
          />
        </div>

        <div className={milestone.content}>
          <div className={milestone.text}>
            <span className={milestone.eyebrow}>Editando agora</span>
            <strong className={milestone.title}>{title}</strong>
          </div>

          <button
            type="button"
            className={summary.ghostButton}
            onClick={() => {
              toast.dismiss(toastId);
              onView();
            }}
          >
            Ver
          </button>
        </div>

        <button type="button" className={milestone.close} onClick={close} aria-label="Fechar">
          <LuX size={14} />
        </button>
      </div>
    </BaseToast>
  );
};

export default FormsEditingNowToast;
