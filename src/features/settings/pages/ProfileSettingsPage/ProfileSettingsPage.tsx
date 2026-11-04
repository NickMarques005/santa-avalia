import React from "react";
import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import { useUser } from "@/app/contexts/global/user/UserContext";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import SkeletonCircle from "@/shared/components/feedback/skeleton/circle/SkeletonCircle";
import SkeletonSection from "@/shared/components/feedback/skeleton/section/SkeletonSection";
import SkeletonTextBlock from "@/shared/components/feedback/skeleton/text/SkeletonTextBlock";
import EditProfileForm from "./components/EditProfileForm";
import ProfileAboutForm from "./components/ProfileAboutForm";
import ProfilePrivacySection from "./components/ProfilePrivacySection";

// Skeleton que espelha: foto de perfil + botões enviar/remover + nome completo + botão salvar
const ProfileSettingsSkeleton: React.FC = () => (
  <SkeletonSection titleWidth="120px">
    {/* Foto de perfil + botões */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1.25rem",
        marginTop: "0.25rem",
      }}
    >
      <SkeletonCircle size={88} animationDelay="0.04s" />
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <SkeletonBox
            width="120px"
            height="38px"
            radius="99px"
            animationDelay="0.06s"
          />
          <SkeletonBox
            width="110px"
            height="38px"
            radius="99px"
            animationDelay="0.08s"
          />
        </div>
        <SkeletonBox
          width="280px"
          height="10px"
          radius="4px"
          animationDelay="0.1s"
        />
      </div>
    </div>

    {/* Nome completo */}
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        marginTop: "1.5rem",
      }}
    >
      <SkeletonBox
        width="110px"
        height="11px"
        radius="4px"
        animationDelay="0.1s"
      />
      <SkeletonBox
        width="100%"
        height="42px"
        radius="8px"
        animationDelay="0.12s"
      />
      <SkeletonTextBlock lines={[{ width: "240px", height: "10px" }]} gap="0" />
    </div>

    {/* Botão salvar */}
    <SkeletonBox
      width="180px"
      height="42px"
      radius="99px"
      animationDelay="0.14s"
      style={{ marginTop: "1.25rem" }}
    />
  </SkeletonSection>
);

const ProfileSettingsPage = () => {
  const { user } = useUser();

  return (
    <SettingsMainContainer
      title="Perfil público"
      description="Essas informações podem ser exibidas publicamente na plataforma."
    >
      {user ? (
        <>
          <EditProfileForm user={user} />
          <ProfileAboutForm username={user.username} />
          <ProfilePrivacySection />
        </>
      ) : (
        <ProfileSettingsSkeleton />
      )}
    </SettingsMainContainer>
  );
};

export default ProfileSettingsPage;
