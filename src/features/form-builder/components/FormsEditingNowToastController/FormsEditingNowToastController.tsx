import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useAppReady } from "@/shared/hooks/app/useAppReady";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { MY_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import { FORMS_EDITING_NOW_PARAM, FORMS_TAB_SLUG } from "@/features/form/constants/formOverview.constants";
import FormsEditingNowToast from "@/shared/components/feedback/toast/FormsEditingNowToast";
import useFormsPresence from "@/features/form-builder/services/useFormsPresence.api";
import type { Response } from "@/shared/types/api/response.types";
import type { FormEditingNowItem } from "@/features/form-builder/types/form-presence.types";

const TOAST_ID = "forms-editing-now";
// Uma vez por sessão do app: fechado (X ou "Ver") não volta até recarregar a página.
let closedThisSession = false;

/**
 * Toast "forms que você editou estão sendo editados agora": UM aviso para todos os forms, persistente (sai só no X
 * ou na ação: "Abrir formulário" com um form, "Ver formulários" com vários). A lista vem uma vez ao entrar; com o toast aberto, a presença ao vivo atualiza o MESMO toast (quem
 * saiu some; sem ninguém em nenhum form, o toast fecha).
 */
const FormsEditingNowToasts: React.FC<{ userId: string }> = ({ userId }) => {
  const navigate = useNavigate();
  const [closed, setClosed] = useState(closedThisSession);

  const { data } = useRequestQuery<Response<FormEditingNowItem[]>>(
    ["form-presence", "editing-now"],
    { endpoint: MY_FORM_ENDPOINTS.GET_FORMS_EDITING_NOW, method: "GET" },
    { enabled: !closed, staleTime: Infinity, refetchOnWindowFocus: false },
  );
  const initial = useMemo(() => data?.data ?? [], [data]);

  const presence = useFormsPresence(closed ? [] : initial.map((item) => item.formId));
  const items = useMemo(
    () =>
      initial
        .map((item) => ({
          ...item,
          actors: (presence[item.formId] ?? item.actors).filter((actor) => actor.id !== userId),
        }))
        .filter((item) => item.actors.length > 0),
    [initial, presence, userId],
  );

  useEffect(() => {
    if (closed) return;
    if (items.length === 0) {
      toast.dismiss(TOAST_ID);
      return;
    }

    const close = () => {
      closedThisSession = true;
      setClosed(true);
    };
    // Na prática são forms de evento (form avulso só o dono edita) → aba Projetos.
    const tab = items.every((item) => item.type === "event") ? "project" : "mine";
    // Um form só: abre direto no builder; vários: lista da biblioteca filtrada por "editando agora".
    const view = () => {
      close();
      if (items.length === 1) {
        navigate(CompleteBuildFormPaths.ROOT.replace(":id", encodeURIComponent(items[0].formId)));
        return;
      }
      navigate(`${CompleteDesktopPaths.LIBRARY_FORMS}/${FORMS_TAB_SLUG[tab]}?${FORMS_EDITING_NOW_PARAM}=1`);
    };

    // Mesmo `id`: o react-hot-toast atualiza o toast aberto em vez de empilhar outro.
    toast.custom(
      (t) => (
        <FormsEditingNowToast toastId={t.id} visible={t.visible} items={items} onView={view} onClose={close} />
      ),
      { id: TOAST_ID, toasterId: "feature", position: "bottom-right", duration: Infinity },
    );
  }, [items, closed, navigate]);

  return null;
};

// Só depois do app pronto e com usuário logado (mesmo gate do EventProgressToastController).
const FormsEditingNowToastController: React.FC = () => {
  const appReady = useAppReady();
  const { user } = useUser();
  return appReady && user?.id ? <FormsEditingNowToasts userId={user.id} /> : null;
};

export default FormsEditingNowToastController;
