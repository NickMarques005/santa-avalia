import React, { useMemo } from "react";
import styles from "./MemberStatCardGrid.module.scss";
import { EventMember } from "@/shared/types/features/event/event.types";
import { TbUsers, TbBolt, TbShield } from "react-icons/tb";
import { LuMail } from "react-icons/lu";
import MemberStatCard from "../MemberStatCard/MemberStatCard";

interface MemberStatCardGridProps {
  members: EventMember[];
}

const MemberStatCardGrid: React.FC<MemberStatCardGridProps> = ({ members }) => {
  const stats = useMemo(() => {
    const total = members.length;
    const active = members.filter((m) => m.status === "active").length;
    const pendingInvites = 3;
    const advancedPerms = members.filter(
      (m) => m.role === "administrador" || m.role === "gerente",
    ).length;

    return { total, active, pendingInvites, advancedPerms };
  }, [members]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.grid}>
        <MemberStatCard
          icon={TbUsers}
          iconSize={21}
          value={stats.total || 15}
          label="Colaboradores"
          subLabel="Total de membros"
          accentColor="#ef4444"
        />
        <MemberStatCard
          icon={TbBolt}
          iconSize={21}
          value={stats.active || 11}
          label="Ativos"
          subLabel="Nos últimos 7 dias"
          accentColor="#10b981"
          trend={{ value: "+2 hoje", positive: true }}
        />
        <MemberStatCard
          icon={LuMail}
          iconSize={19}
          value={stats.pendingInvites}
          label="Convites pendentes"
          subLabel="Aguardando aceite"
          accentColor="#f97316"
        />
        <MemberStatCard
          icon={TbShield}
          iconSize={21}
          value={stats.advancedPerms || 6}
          label="Com permissões avançadas"
          subLabel="Acesso elevado"
          accentColor="#6366f1"
        />
      </div>
    </div>
  );
};

export default MemberStatCardGrid;
