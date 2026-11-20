import React, { useState } from "react";
import { LuFlaskConical, LuX } from "react-icons/lu";
import WelcomeUserPopup from "../../components/WelcomeUserPopup/WelcomeUserPopup";
import EventStartedPopup from "../../components/EventStartedPopup";
import PresentationStartedPopup from "../../components/PresentationStartedPopup";
import PresentationFinishedPopup from "../../components/PresentationFinishedPopup";
import ResultsPublishedPopup from "../../components/ResultsPublishedPopup";
import RoleChangedPopup from "../../components/RoleChangedPopup";
import EventClosedPopup from "../../components/EventClosedPopup";
import { resultsToastService } from "@/resources/toast/resultsToastService";
import { requestToastService } from "@/resources/toast/requestToastService";
import LegalAcceptancePanel from "@/features/legal/components/LegalAcceptanceController/LegalAcceptancePanel";
import images from "@/shared/utils/ui/images/images";
import type { UserRole } from "@/shared/types/auth/userRole.types";
import styles from "./PopupTestLauncher.module.scss";

/*
 * TEMPORÁRIO (F2 do PLANO_FINALIZACAO): abre qualquer popup do app sob demanda para revisar o visual.
 * Nada aqui persiste — welcome não é marcado como visto, aceite não grava, "Participar" não navega.
 * Remover junto com o <PopupTestLauncher /> do AppPopupControllerGroup quando os popups estiverem prontos.
 */

type ActivePopup =
  | { type: "welcome"; role: UserRole }
  | { type: "eventStarted"; withImage: boolean }
  | { type: "presentationStarted"; withImage: boolean }
  | { type: "presentationFinished"; withImage: boolean }
  | { type: "eventClosed"; withImage: boolean; closedEarly: boolean }
  | { type: "resultsPublished"; withStats: boolean }
  | { type: "roleChanged"; from: UserRole; to: UserRole }
  | { type: "legal"; isUpdate: boolean };

// `run`: opções que não abrem popup (ex.: toasts) — só disparam algo.
type TestOption = { label: string } & ({ popup: ActivePopup } | { run: () => void });

const GROUPS: { title: string; options: TestOption[] }[] = [
  {
    title: "Boas-vindas",
    options: [
      { label: "Avaliador", popup: { type: "welcome", role: "avaliador" } },
      { label: "Gerente", popup: { type: "welcome", role: "gerente" } },
      { label: "Administrador", popup: { type: "welcome", role: "administrador" } },
      { label: "Sem cargo", popup: { type: "welcome", role: null } },
    ],
  },
  {
    title: "Evento começou",
    options: [
      { label: "Com imagem", popup: { type: "eventStarted", withImage: true } },
      { label: "Sem imagem", popup: { type: "eventStarted", withImage: false } },
    ],
  },
  {
    title: "Apresentação começou",
    options: [
      { label: "Com imagem", popup: { type: "presentationStarted", withImage: true } },
      { label: "Sem imagem", popup: { type: "presentationStarted", withImage: false } },
    ],
  },
  {
    title: "Evento encerrado",
    options: [
      { label: "Com imagem", popup: { type: "eventClosed", withImage: true, closedEarly: false } },
      { label: "Sem imagem", popup: { type: "eventClosed", withImage: false, closedEarly: false } },
      { label: "Antes do previsto", popup: { type: "eventClosed", withImage: true, closedEarly: true } },
    ],
  },
  {
    title: "Apresentação encerrada",
    options: [
      { label: "Com avatar", popup: { type: "presentationFinished", withImage: true } },
      { label: "Sem avatar", popup: { type: "presentationFinished", withImage: false } },
    ],
  },
  {
    title: "Resultados publicados",
    options: [
      { label: "Com números", popup: { type: "resultsPublished", withStats: true } },
      { label: "Sem números", popup: { type: "resultsPublished", withStats: false } },
      {
        label: "Toast de quem publicou",
        run: () => resultsToastService.published({ eventName: "Feira de Ciências e Tecnologia 2026" }),
      },
    ],
  },
  {
    title: "Cargo mudou",
    options: [
      { label: "Avaliador → Gerente", popup: { type: "roleChanged", from: "avaliador", to: "gerente" } },
      { label: "Avaliador → Admin", popup: { type: "roleChanged", from: "avaliador", to: "administrador" } },
      { label: "Admin → Avaliador", popup: { type: "roleChanged", from: "administrador", to: "avaliador" } },
      { label: "Gerente → Avaliador", popup: { type: "roleChanged", from: "gerente", to: "avaliador" } },
      {
        // Mesmo texto que o back devolve (UNAUTHORIZED_ROLE) e que vira o toast de erro da ação negada.
        label: "Toast de ação negada",
        run: () =>
          requestToastService.error(
            "Seu cargo atual não permite esta ação. Se o seu cargo mudou há pouco, atualize a página.",
          ),
      },
    ],
  },
  {
    title: "Aceite dos termos",
    options: [
      { label: "Primeiro aceite", popup: { type: "legal", isUpdate: false } },
      { label: "Termos atualizados", popup: { type: "legal", isUpdate: true } },
    ],
  },
];

const SAMPLE_EVENT = {
  name: "Feira de Ciências e Tecnologia 2026",
  location: "Auditório Central · Bloco B",
  image: images.desktop_images.my_events_banner,
};

const PopupTestLauncher: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<ActivePopup | null>(null);
  // Remonta o popup a cada abertura: o welcome volta ao primeiro slide mesmo trocando só o cargo.
  const [openCount, setOpenCount] = useState(0);

  const open = (popup: ActivePopup) => {
    setActive(popup);
    setOpenCount((n) => n + 1);
    setMenuOpen(false);
  };
  const close = () => setActive(null);

  return (
    <>
      <div className={styles.launcher}>
        {menuOpen && (
          <div className={styles.menu} role="menu" aria-label="Testar popups">
            <div className={styles.menuHeader}>
              <span>Testar popups</span>
              <small>Nada é salvo</small>
            </div>
            {GROUPS.map((group) => (
              <div key={group.title} className={styles.group}>
                <span className={styles.groupTitle}>{group.title}</span>
                <div className={styles.options}>
                  {group.options.map((option) => (
                    <button
                      key={option.label}
                      type="button"
                      role="menuitem"
                      className={styles.option}
                      onClick={() => {
                        if ("run" in option) {
                          option.run();
                          setMenuOpen(false);
                        } else open(option.popup);
                      }}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          className={styles.trigger}
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar teste de popups" : "Abrir teste de popups"}
        >
          {menuOpen ? <LuX size={16} /> : <LuFlaskConical size={16} />}
          <span>Popups</span>
        </button>
      </div>

      {active?.type === "welcome" && (
        <WelcomeUserPopup key={openCount} isOpen onClose={close} onComplete={close} userRole={active.role} />
      )}

      {active?.type === "eventStarted" && (
        <EventStartedPopup
          key={openCount}
          isOpen
          eventName={SAMPLE_EVENT.name}
          imageUrl={active.withImage ? SAMPLE_EVENT.image : null}
          locationName={SAMPLE_EVENT.location}
          onDismiss={close}
          onParticipate={close}
        />
      )}

      {active?.type === "presentationStarted" && (
        <PresentationStartedPopup
          key={openCount}
          isOpen
          presentationName="Banca de TCC — Engenharia 2026"
          imageUrl={active.withImage ? images.desktop_images.my_presentations_banner : null}
          onDismiss={close}
          onParticipate={close}
        />
      )}

      {active?.type === "presentationFinished" && (
        <PresentationFinishedPopup
          key={openCount}
          isOpen
          presentationName="Banca de TCC — Engenharia 2026"
          imageUrl={active.withImage ? images.desktop_images.my_presentations_banner : null}
          projectCount={12}
          evaluationCount={36}
          onDismiss={close}
          onViewResults={close}
        />
      )}

      {active?.type === "eventClosed" && (
        <EventClosedPopup
          key={openCount}
          isOpen
          eventName={SAMPLE_EVENT.name}
          imageUrl={active.withImage ? SAMPLE_EVENT.image : null}
          closedEarly={active.closedEarly}
          projectCount={48}
          evaluationCount={192}
          onDismiss={close}
          onViewResults={close}
        />
      )}

      {active?.type === "resultsPublished" && (
        <ResultsPublishedPopup
          key={openCount}
          isOpen
          eventName={SAMPLE_EVENT.name}
          projectCount={active.withStats ? 48 : null}
          evaluationCount={active.withStats ? 192 : null}
          evaluatorCount={active.withStats ? 24 : null}
          onDismiss={close}
          onViewResults={close}
        />
      )}

      {active?.type === "roleChanged" && (
        <RoleChangedPopup
          key={openCount}
          isOpen
          previousRole={active.from}
          newRole={active.to}
          onDismiss={close}
          onNavigate={close}
        />
      )}

      {active?.type === "legal" && (
        <LegalAcceptancePanel key={openCount} isUpdate={active.isUpdate} onAccept={close} onLogout={close} />
      )}
    </>
  );
};

export default PopupTestLauncher;
