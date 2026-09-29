import React from "react";
import { TbMapPin } from "react-icons/tb";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import CustomMapPreview from "@/shared/components/media/map/CustomMapPreview/CustomMapPreview";
import styles from "./LiveEventLocationCard.module.scss";

interface LiveEventLocationCardProps {
  latitude: number;
  longitude: number;
}

const LiveEventLocationCard: React.FC<LiveEventLocationCardProps> = ({ latitude, longitude }) => (
  <PageSectionCard title="Localização do Evento" icon={TbMapPin} iconSize={18} className={styles.card}>
    <div className={styles.map}>
      <CustomMapPreview lat={latitude} lng={longitude} zoom={14} height="260px" markerColor="#e22948" />
    </div>
  </PageSectionCard>
);

export default LiveEventLocationCard;
