import React from "react";
import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import { useUser } from "@/app/contexts/global/user/UserContext";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import SkeletonSection from "@/shared/components/feedback/skeleton/section/SkeletonSection";
import SkeletonTextBlock from "@/shared/components/feedback/skeleton/text/SkeletonTextBlock";
import ChangeUsernameSection from "./components/ChangeUsernameSection";
import ChangeRoleSection from "./components/ChangeRoleSection";
import DeleteAccountSection from "./components/DeleteAccountSection";

// Skeleton que espelha a estrutura visual da AccountSettingsPage
const AccountSettingsSkeleton: React.FC = () => (
  <>
    {/* Mudar Nome de usuário */}
    <SkeletonSection titleWidth="220px">
      <SkeletonTextBlock lines={[{ width: "260px", height: "11px" }]} gap="0" />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          marginTop: "1rem",
        }}
      >
        <SkeletonBox
          width="100px"
          height="11px"
          radius="4px"
          animationDelay="0.04s"
        />
        <SkeletonBox
          width="100%"
          height="42px"
          radius="8px"
          animationDelay="0.06s"
        />
        <SkeletonBox
          width="340px"
          height="10px"
          radius="4px"
          animationDelay="0.08s"
        />
      </div>
      <SkeletonBox
        width="200px"
        height="42px"
        radius="99px"
        animationDelay="0.1s"
        style={{ marginTop: "1.25rem" }}
      />
    </SkeletonSection>

    {/* Trocar de cargo */}
    <SkeletonSection titleWidth="160px">
      <SkeletonTextBlock lines={[{ width: "240px", height: "11px" }]} gap="0" />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          marginTop: "1rem",
        }}
      >
        <SkeletonBox
          width="140px"
          height="11px"
          radius="4px"
          animationDelay="0.06s"
        />
        <SkeletonBox
          width="100%"
          height="42px"
          radius="8px"
          animationDelay="0.08s"
        />
        <SkeletonBox
          width="200px"
          height="10px"
          radius="4px"
          animationDelay="0.1s"
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          marginTop: "1.25rem",
        }}
      >
        <SkeletonBox
          width="100px"
          height="11px"
          radius="4px"
          animationDelay="0.12s"
        />
        <SkeletonBox
          width="100%"
          height="90px"
          radius="8px"
          animationDelay="0.14s"
        />
      </div>
      <SkeletonBox
        width="240px"
        height="42px"
        radius="99px"
        animationDelay="0.16s"
        style={{ marginTop: "1.25rem" }}
      />
    </SkeletonSection>

    {/* Deletar conta */}
    <SkeletonSection titleWidth="140px">
      <SkeletonTextBlock
        lines={[
          { width: "360px", height: "11px" },
          { width: "280px", height: "11px" },
        ]}
        gap="0.4rem"
      />
      <SkeletonBox
        width="160px"
        height="42px"
        radius="99px"
        animationDelay="0.1s"
        style={{ marginTop: "1.25rem" }}
      />
    </SkeletonSection>
  </>
);

const AccountSettingsPage = () => {
  const { user } = useUser();

  return (
    <SettingsMainContainer
      title="Conta"
      description="Gerencie configurações da sua conta."
    >
      {user ? (
        <>
          <ChangeUsernameSection user={user} />
          <ChangeRoleSection />
          <DeleteAccountSection />
        </>
      ) : (
        <AccountSettingsSkeleton />
      )}
    </SettingsMainContainer>
  );
};

export default AccountSettingsPage;
