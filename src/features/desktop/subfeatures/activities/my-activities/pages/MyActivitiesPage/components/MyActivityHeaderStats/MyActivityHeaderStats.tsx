import SecondaryGridStats from "@/shared/components/display/stats/SecondaryGridStats";
import SecondaryGridStatCard from "@/shared/components/display/stats/SecondaryGridStatCard";
import { MyActivityHeaderStatsProps } from "./types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";

const MyActivityHeaderStats: React.FC<MyActivityHeaderStatsProps> = ({
  total,
  unread,
  today,
  lastActivityAt,
}) => (
  <SecondaryGridStats columns={4} gap={18} minCardWidth={240}>
    <SecondaryGridStatCard
      variant="hero"
      title="Total de atividades"
      value={total}
      sublabel="Todas as atividades"
    />
    <SecondaryGridStatCard
      title="Não lidas"
      value={unread}
      sublabel="Aguardando leitura"
    />
    <SecondaryGridStatCard
      title="Hoje"
      value={today}
      sublabel="Registradas hoje"
    />
    <SecondaryGridStatCard
      title="Última atividade"
      value={lastActivityAt ? formatRelativeTimeFromNow(lastActivityAt) : "—"}
      sublabel="Mais recente"
    />
  </SecondaryGridStats>
);

export default MyActivityHeaderStats;
